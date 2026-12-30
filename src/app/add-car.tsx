import { CameraView, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Fonts, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/contexts/theme-context';
import { addBrand, getBrands } from '@/database/brand-queries';
import { addCar } from '@/database/car-queries';

// Información que podemos recibir del catálogo UPCitemdb.
type CatalogItem = {
  title?: string;
  brand?: string;
  images?: string[];
};

// Estructura de la respuesta del catálogo.
type CatalogResponse = {
  code?: string;
  total?: number;
  items?: CatalogItem[];
};

// Limpia expresiones comerciales sin eliminar términos propios del modelo.
function cleanCarName(name: string, brandName: string): string {
  let cleanedName = name.trim();

  if (brandName) {
    const escapedBrand = brandName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    cleanedName = cleanedName.replace(
      new RegExp(`^${escapedBrand}\\s*[-–—:]?\\s*`, 'i'),
      ''
    );
  }

  cleanedName = cleanedName
    .replace(/\b\d+(?:\.\d+)?\s*:\s*\d+(?:\.\d+)?\s*scale\b/gi, ' ')
    .replace(/\bdie[-\s]?cast\s+toy\s+car\b/gi, ' ')
    .replace(/\b(?:replicas?|items?\s+may\s+not\s+be\s+pictured|styles?\s*(?:&|and)\s*colors?\s*may\s*vary|items?\s*may\s*vary|item\s*may\s*vary)\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^[\s\-–—:,]+|[\s\-–—:,]+$/g, '')
    .trim();

  return cleanedName || name.trim();
}

/**
 * Pantalla para agregar un vehículo a la colección.
 *
 * Permite identificar un vehículo mediante su código de barras
 * o introducir sus datos manualmente.
 *
 * También permite buscar información en un catálogo externo,
 * seleccionar una fotografía y guardar el vehículo en SQLite.
 */
export default function AddCarScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const [permission, requestPermission] = useCameraPermissions();

  // Estados relacionados con la identificación del vehículo.
  const [scannedCode, setScannedCode] = useState<string | null>(null);
  const [manualMode, setManualMode] = useState(false);

  // Estados relacionados con las marcas disponibles en SQLite.
  const [brands, setBrands] = useState<Awaited<ReturnType<typeof getBrands>>>([]);
  const [selectedBrandId, setSelectedBrandId] = useState<number | null>(null);
  const [brandSearch, setBrandSearch] = useState('');
  const [isAddingBrand, setIsAddingBrand] = useState(false);

  // Estado del nombre del modelo.
  const [name, setName] = useState('');

  // Estados relacionados con las fotografías.
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [catalogImageUri, setCatalogImageUri] = useState<string | null>(null);

  // Estados de búsqueda, carga y mensajes.
  const [isSearching, setIsSearching] = useState(false);
  const [searchMessage, setSearchMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  /**
   * Carga las marcas registradas en SQLite.
   *
   * Se utilizan para que el usuario pueda seleccionar
   * la marca correspondiente al vehículo.
   */
  useEffect(() => {
    async function loadBrands() {
      try {
        const result = await getBrands();
        setBrands(result);
      } catch {
        setSaveError('No se pudieron cargar las marcas.');
      }
    }

    loadBrands();
  }, []);

  /**
   * Consulta UPCitemdb utilizando el código de barras.
   *
   * Si encuentra el producto, completa los datos disponibles.
   * Si no encuentra información o no hay conexión,
   * permite continuar con el registro manual.
   */
  async function searchCatalog(barcode: string) {
    setIsSearching(true);
    setSearchMessage(null);
    setCatalogImageUri(null);

    try {
      const response = await fetch(
        `https://api.upcitemdb.com/prod/trial/lookup?upc=${encodeURIComponent(barcode)}`,
        {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
        }
      );

      // El catálogo puede responder con un error si el código no existe.
      if (response.status === 404) {
        setSearchMessage(
          'No encontramos este vehículo. Puedes completar sus datos manualmente.'
        );
        return;
      }

      // El servicio puede limitar las consultas gratuitas.
      if (response.status === 429) {
        setSearchMessage(
          'Se alcanzó el límite de consultas gratuitas. Puedes continuar manualmente.'
        );
        return;
      }

      if (!response.ok) {
        throw new Error('No se pudo consultar el catálogo.');
      }

      const data: CatalogResponse = await response.json();
      const item = data.items?.[0];

      // Si no hay resultados, no impedimos el registro manual.
      if (!item) {
        setSearchMessage(
          'No encontramos información para este código. Completa los datos manualmente.'
        );
        return;
      }

      // Completar el nombre del modelo sin información comercial innecesaria.
      setName(cleanCarName(item.title ?? '', item.brand ?? ''));
      setSelectedBrandId(null);
      setBrandSearch(item.brand ?? '');

      // Buscar si la marca encontrada ya existe en SQLite.
      if (item.brand) {
        const matchingBrand = brands.find(
          (brand) =>
            brand.name.trim().toLowerCase() ===
            item.brand?.trim().toLowerCase()
        );

        if (matchingBrand) {
          setSelectedBrandId(matchingBrand.id);
          setBrandSearch(matchingBrand.name);
        }
      }

      // Guardar la dirección de la fotografía encontrada para mostrarla.
      if (item.images && item.images.length > 0) {
        setCatalogImageUri(item.images[0]);
      }

      setSearchMessage(
        'Encontramos información del producto. Revisa los datos antes de continuar.'
      );
    } catch {
      // Un fallo de conexión no debe impedir agregar el vehículo.
      setSearchMessage(
        'No fue posible conectar con el catálogo. Puedes completar los datos manualmente.'
      );
    } finally {
      setIsSearching(false);
    }
  }

  /**
   * Procesa el código detectado por la cámara.
   *
   * Después de leerlo, muestra el formulario y comienza
   * automáticamente la búsqueda en el catálogo.
   */
  function handleBarcodeScanned(barcode: string) {
    setScannedCode(barcode);
    setManualMode(true);
    searchCatalog(barcode);
  }

  /**
   * Permite comenzar un registro sin escanear un código.
   *
   * Es útil para vehículos que no tienen caja o código de barras.
   */
  function startManualEntry() {
    setManualMode(true);
    setScannedCode(null);
    setSearchMessage(
      'Puedes completar los datos del vehículo manualmente.'
    );
  }

  /**
   * Reinicia el formulario y permite comenzar otro registro.
   */
  function resetScanner() {
    setScannedCode(null);
    setManualMode(false);

    setName('');
    setBrandSearch('');
    setSelectedBrandId(null);
    setImageUri(null);
    setCatalogImageUri(null);

    setSearchMessage(null);
    setSaveError(null);
  }

  /**
   * Abre la galería para seleccionar una fotografía.
   *
   * La imagen seleccionada se muestra como vista previa.
   */
  async function selectPhoto() {
    try {
      setSaveError(null);

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      setSaveError('No se pudo seleccionar la fotografía.');
    }
  }

  /**
   * Abre la cámara para tomar una fotografía del vehículo.
   */
  async function takePhoto() {
    try {
      setSaveError(null);

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        setImageUri(result.assets[0].uri);
      }
    } catch {
      setSaveError('No se pudo tomar la fotografía.');
    }
  }

  /**
   * Registra una marca nueva y la selecciona automáticamente.
   */
  async function handleAddBrand() {
    const normalizedName = brandSearch.trim();

    if (!normalizedName) {
      setSaveError('Escribe el nombre de la marca.');
      return;
    }

    const existingBrand = brands.find(
      (brand) => brand.name.trim().toLowerCase() === normalizedName.toLowerCase()
    );

    if (existingBrand) {
      setSelectedBrandId(existingBrand.id);
      setBrandSearch(existingBrand.name);
      setSaveError(null);
      return;
    }

    try {
      setIsAddingBrand(true);
      setSaveError(null);

      const brandId = await addBrand(normalizedName);
      const updatedBrands = await getBrands();

      setBrands(updatedBrands);
      setSelectedBrandId(brandId);
      setBrandSearch(normalizedName);
    } catch (error) {
      setSaveError(
        error instanceof Error ? error.message : 'No se pudo agregar la marca.'
      );
    } finally {
      setIsAddingBrand(false);
    }
  }

  /**
   * Valida los datos y registra el vehículo en SQLite.
   *
   * El registro solamente se realiza cuando el usuario
   * presiona el botón de confirmación.
   */
  async function saveCar() {
    setSaveError(null);

    // El nombre del modelo es obligatorio.
    if (!name.trim()) {
      setSaveError('El nombre del modelo es obligatorio.');
      return;
    }

    // Es necesario seleccionar una marca registrada.
    if (!selectedBrandId) {
      setSaveError('Selecciona una marca para el vehículo.');
      return;
    }

    try {
      setIsSaving(true);

      // Registrar el vehículo utilizando la consulta existente.
      await addCar({
        barcode: scannedCode,
        name: name.trim(),
        brandId: selectedBrandId,
        imageUri,
        quantity: 1,
      });

      // Regresar a la pantalla anterior después del registro.
      router.back();
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : 'No se pudo guardar el vehículo.'
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: colors.background },
      ]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Encabezado de la pantalla */}
        <View style={styles.header}>
          <Pressable
            onPress={() => router.back()}
            style={({ pressed }) => [
              styles.backButton,
              { backgroundColor: colors.backgroundElement },
              pressed && styles.pressed,
            ]}
            accessibilityRole="button"
            accessibilityLabel="Regresar"
          >
            <SymbolView
              name={{
                ios: 'chevron.left',
                android: 'arrow_back',
              }}
              tintColor={colors.textAccent}
              size={24}
            />
          </Pressable>

          <View style={styles.heading}>
            <Text style={[styles.title, { color: colors.text }]}>
              Agregar carro
            </Text>

            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Incorpora un nuevo modelo a tu colección.
            </Text>
          </View>
        </View>

        {/* Escáner de códigos de barras */}
        {!manualMode && (
          <View
            style={[
              styles.scannerCard,
              { backgroundColor: colors.backgroundElement },
            ]}
          >
            {!permission ? (
              <Text style={[styles.scannerDescription, { color: colors.textSecondary }]}>
                Comprobando permisos de la cámara...
              </Text>
            ) : !permission.granted ? (
              <>
                <SymbolView
                  name={{ ios: 'camera.fill', android: 'photo_camera' }}
                  tintColor={colors.iconAccent}
                  size={64}
                />

                <Text style={[styles.scannerTitle, { color: colors.textAccent }]}>
                  Acceso a la cámara
                </Text>

                <Text style={[styles.scannerDescription, { color: colors.textSecondary }]}>
                  Necesitamos permiso para escanear el código de barras.
                </Text>

                <Pressable
                  onPress={requestPermission}
                  style={({ pressed }) => [
                    styles.actionButton,
                    { backgroundColor: colors.backgroundSelected },
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={[styles.actionButtonText, { color: colors.textAccent }]}>
                    Permitir acceso a la cámara
                  </Text>
                </Pressable>
              </>
            ) : (
              <>
                <CameraView
                  style={styles.camera}
                  facing="back"
                  barcodeScannerSettings={{
                    barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e'],
                  }}
                  onBarcodeScanned={({ data }) => handleBarcodeScanned(data)}
                />

                <Text style={[styles.cameraInstruction, { color: colors.text }]}>
                  Coloca el código de barras dentro de la cámara.
                </Text>
              </>
            )}
          </View>
        )}

        {/* Alternativa para vehículos sin código de barras */}
        {!manualMode && (
          <Pressable
            onPress={startManualEntry}
            style={({ pressed }) => [
              styles.secondaryButton,
              { backgroundColor: colors.backgroundElement },
              pressed && styles.pressed,
            ]}
          >
            <SymbolView
              name={{ ios: 'square.and.pencil', android: 'edit' }}
              tintColor={colors.textAccent}
              size={20}
            />

            <Text style={[styles.actionButtonText, { color: colors.textAccent }]}>
              Agregar manualmente sin código
            </Text>
          </Pressable>
        )}

        {/* Formulario de información y fotografía */}
        {manualMode && (
          <>
            {/* Información del vehículo */}
            <View
              style={[
                styles.sectionCard,
                { backgroundColor: colors.backgroundElement },
              ]}
            >
              <Text style={[styles.sectionTitle, { color: colors.textAccent }]}>
                Identificación del vehículo
              </Text>

              {/* Mostrar el código leído, si existe */}
              {scannedCode && (
                <View style={styles.codeContainer}>
                  <SymbolView
                    name={{ ios: 'barcode', android: 'qr_code' }}
                    tintColor={colors.iconAccent}
                    size={25}
                  />

                  <Text style={[styles.codeText, { color: colors.text }]}>
                    {scannedCode}
                  </Text>
                </View>
              )}

              {/* Indicador de búsqueda en el catálogo */}
              {isSearching && (
                <View style={styles.statusContainer}>
                  <ActivityIndicator color={colors.textAccent} />

                  <Text style={[styles.statusText, { color: colors.textSecondary }]}>
                    Buscando información del vehículo...
                  </Text>
                </View>
              )}

              {/* Resultado o mensaje de la búsqueda */}
              {searchMessage && (
                <Text style={[styles.statusText, { color: colors.textSecondary }]}>
                  {searchMessage}
                </Text>
              )}

              {/* Nombre del modelo */}
              <Text style={[styles.label, { color: colors.text }]}>
                Nombre del modelo *
              </Text>

              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Ej. Lamborghini Aventador"
                placeholderTextColor={colors.textSecondary}
                style={[
                  styles.input,
                  { color: colors.text, backgroundColor: colors.background },
                ]}
              />

              {/* Selección o registro de una marca */}
              <Text style={[styles.label, { color: colors.text }]}>
                Marca *
              </Text>

              <TextInput
                value={brandSearch}
                onChangeText={(value) => {
                  setBrandSearch(value);
                  setSelectedBrandId(null);
                }}
                placeholder="Buscar o escribir una marca"
                placeholderTextColor={colors.textSecondary}
                autoCapitalize="words"
                style={[
                  styles.input,
                  { color: colors.text, backgroundColor: colors.background },
                ]}
              />

              <View style={styles.brandList}>
                {brands
                  .filter((brand) =>
                    brand.name.toLowerCase().includes(brandSearch.trim().toLowerCase())
                  )
                  .map((brand) => (
                    <Pressable
                      key={brand.id}
                      onPress={() => {
                        setSelectedBrandId(brand.id);
                        setBrandSearch(brand.name);
                        setSaveError(null);
                      }}
                      style={[
                        styles.brandOption,
                        {
                          backgroundColor:
                            selectedBrandId === brand.id
                              ? colors.backgroundSelected
                              : colors.background,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.brandText,
                          {
                            color:
                              selectedBrandId === brand.id
                                ? colors.textAccent
                                : colors.text,
                          },
                        ]}
                      >
                        {brand.name}
                      </Text>
                    </Pressable>
                  ))}
              </View>

              {brandSearch.trim() && !brands.some(
                (brand) => brand.name.trim().toLowerCase() === brandSearch.trim().toLowerCase()
              ) && (
                <Pressable
                  onPress={handleAddBrand}
                  disabled={isAddingBrand}
                  style={({ pressed }) => [
                    styles.addBrandButton,
                    { backgroundColor: colors.backgroundSelected },
                    pressed && styles.pressed,
                  ]}
                >
                  {isAddingBrand ? (
                    <ActivityIndicator color={colors.textAccent} />
                  ) : (
                    <Text style={[styles.actionButtonText, { color: colors.textAccent }]}>
                      + Agregar marca “{brandSearch.trim()}”
                    </Text>
                  )}
                </Pressable>
              )}
            </View>

            {/* Fotografía del vehículo */}
            <View
              style={[
                styles.sectionCard,
                { backgroundColor: colors.backgroundElement },
              ]}
            >
              <Text style={[styles.sectionTitle, { color: colors.textAccent }]}>
                Fotografía del vehículo
              </Text>

              {/* Mostrar la fotografía elegida por el usuario */}
              {imageUri ? (
                <Image
                  source={{ uri: imageUri }}
                  style={styles.photoPreview}
                  resizeMode="contain"
                />
              ) : catalogImageUri ? (
                <>
                  {/* La fotografía del catálogo es solo una referencia online */}
                  <Image
                    source={{ uri: catalogImageUri }}
                    style={styles.photoPreview}
                    resizeMode="contain"
                  />

                  <Text style={[styles.statusText, { color: colors.textSecondary }]}>
                    Imagen encontrada en el catálogo. Selecciona una fotografía
                    de tu dispositivo para guardarla localmente.
                  </Text>
                </>
              ) : (
                <View style={styles.photoPlaceholder}>
                  <SymbolView
                    name={{ ios: 'photo', android: 'image' }}
                    tintColor={colors.iconSecondary}
                    size={48}
                  />

                  <Text style={[styles.statusText, { color: colors.textSecondary }]}>
                    Todavía no hay fotografía.
                  </Text>
                </View>
              )}

              {/* Opciones para obtener una fotografía */}
              <View style={styles.photoActions}>
                <Pressable
                  onPress={takePhoto}
                  style={({ pressed }) => [
                    styles.photoButton,
                    { backgroundColor: colors.backgroundSelected },
                    pressed && styles.pressed,
                  ]}
                >
                  <SymbolView
                    name={{ ios: 'camera', android: 'photo_camera' }}
                    tintColor={colors.textAccent}
                    size={20}
                  />

                  <Text style={[styles.actionButtonText, { color: colors.textAccent }]}>
                    Tomar foto
                  </Text>
                </Pressable>

                <Pressable
                  onPress={selectPhoto}
                  style={({ pressed }) => [
                    styles.photoButton,
                    { backgroundColor: colors.backgroundSelected },
                    pressed && styles.pressed,
                  ]}
                >
                  <SymbolView
                    name={{ ios: 'photo.on.rectangle', android: 'photo_library' }}
                    tintColor={colors.textAccent}
                    size={20}
                  />

                  <Text style={[styles.actionButtonText, { color: colors.textAccent }]}>
                    Galería
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Mostrar errores de validación o almacenamiento */}
            {saveError && (
              <Text style={styles.errorText}>
                {saveError}
              </Text>
            )}

            {/* Confirmación explícita para guardar el vehículo */}
            <Pressable
              onPress={saveCar}
              disabled={isSaving || isSearching}
              style={({ pressed }) => [
                styles.saveButton,
                { backgroundColor: colors.backgroundSelected },
                (pressed || isSaving || isSearching) && styles.pressed,
              ]}
            >
              {isSaving ? (
                <ActivityIndicator color={colors.textAccent} />
              ) : (
                <Text style={[styles.saveButtonText, { color: colors.textAccent }]}>
                  Agregar a mi colección
                </Text>
              )}
            </Pressable>

            {/* Permitir regresar al escáner para iniciar otro registro */}
            <Pressable
              onPress={resetScanner}
              style={styles.resetButton}
            >
              <Text style={[styles.resetText, { color: colors.textSecondary }]}>
                Volver al escáner
              </Text>
            </Pressable>
          </>
        )}

        {/* Información sobre el registro */}
        <View style={styles.infoSection}>
          <SymbolView
            name={{ ios: 'info.circle', android: 'info' }}
            tintColor={colors.iconAccent}
            size={22}
          />

          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            El vehículo solamente se incorporará a tu colección
            después de que confirmes su registro.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Estilos de la pantalla para mantener la identidad visual de la aplicación.
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.three,
    paddingBottom: Spacing.four,
    gap: Spacing.four,
  },
  header: {
    gap: Spacing.three,
  },
  backButton: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  heading: {
    gap: Spacing.two,
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 34,
  },
  subtitle: {
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  scannerCard: {
    minHeight: 300,
    borderRadius: 22,
    padding: Spacing.four,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.three,
  },
  scannerTitle: {
    fontFamily: Fonts.bold,
    fontSize: 19,
    textAlign: 'center',
  },
  scannerDescription: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  camera: {
    width: '100%',
    height: 300,
    borderRadius: 16,
  },
  cameraInstruction: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  actionButton: {
    paddingHorizontal: Spacing.four,
    paddingVertical: Spacing.three,
    borderRadius: 14,
    alignItems: 'center',
  },
  actionButtonText: {
    fontFamily: Fonts.semiBold,
    fontSize: 14,
    textAlign: 'center',
  },
  secondaryButton: {
    minHeight: 54,
    borderRadius: 16,
    padding: Spacing.three,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  sectionCard: {
    borderRadius: 22,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  sectionTitle: {
    fontFamily: Fonts.bold,
    fontSize: 19,
  },
  codeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  codeText: {
    fontFamily: Fonts.bold,
    fontSize: 18,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  statusText: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  label: {
    fontFamily: Fonts.semiBold,
    fontSize: 14,
  },
  input: {
    minHeight: 48,
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    fontFamily: Fonts.regular,
    fontSize: 15,
  },
  brandList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  addBrandButton: {
    minHeight: 46,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.three,
  },
  brandOption: {
    borderRadius: 12,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
  },
  brandText: {
    fontFamily: Fonts.regular,
    fontSize: 13,
  },
  photoPreview: {
    width: '100%',
    height: 260,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
  },
  photoPlaceholder: {
    minHeight: 150,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#898074',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  photoActions: {
    flexDirection: 'row',
    gap: Spacing.two,
  },
  photoButton: {
    flex: 1,
    minHeight: 52,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.two,
    paddingHorizontal: Spacing.two,
  },
  errorText: {
    color: '#D9534F',
    fontFamily: Fonts.regular,
    fontSize: 14,
    textAlign: 'center',
  },
  saveButton: {
    minHeight: 54,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.three,
  },
  saveButtonText: {
    fontFamily: Fonts.semiBold,
    fontSize: 16,
  },
  resetButton: {
    alignItems: 'center',
    padding: Spacing.two,
  },
  resetText: {
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  infoSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
  },
  infoText: {
    flex: 1,
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 21,
  },
});

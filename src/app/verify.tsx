import { useRouter } from 'expo-router';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Fonts, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/contexts/theme-context';
import { getCarByBarcode, type Car } from '@/database/car-queries';
import { getBrands } from '@/database/brand-queries';

// #region Pantalla de verificación
/**
 * Pantalla para verificar si un modelo pertenece a la colección.
 *
 * Esta modalidad únicamente consulta la colección local.
 * Nunca registra ni modifica vehículos.
 */
export default function VerifyScreen() {
  const router = useRouter();
  const { colors } = useAppTheme();
  const [permission, requestPermission] = useCameraPermissions();

  // #region Estados
  const [scannedCode, setScannedCode] = useState<string | null>(null);
  const [scannedCar, setScannedCar] = useState<Car | null>(null);
  const [brandName, setBrandName] = useState<string | null>(null);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  // #endregion

  // #region Consultar vehículo escaneado
  /**
   * Busca el código escaneado en la colección local.
   */
  async function handleBarcodeScanned(data: string) {
    setScannedCode(data);
    setScannedCar(null);
    setBrandName(null);
    setLookupError(null);
    setLookupLoading(true);

    try {
      const car = await getCarByBarcode(data);

      if (car) {
        const brands = await getBrands();
        const brand = brands.find((item) => item.id === car.brandId);

        setScannedCar(car);
        setBrandName(brand?.name ?? 'Marca no disponible');
      }
    } catch (error) {
      console.error('Error al verificar el vehículo:', error);
      setLookupError(
        'No se pudo consultar la colección. Inténtalo nuevamente.'
      );
    } finally {
      setLookupLoading(false);
    }
  }
  // #endregion

  // #region Reiniciar escáner
  /**
   * Reinicia el escáner para leer otro código.
   */
  function resetScanner() {
    setScannedCode(null);
    setScannedCar(null);
    setBrandName(null);
    setLookupError(null);
    setLookupLoading(false);
  }
  // #endregion

  // #region Interfaz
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
        {/* Encabezado */}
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
            <Text
              style={[
                styles.title,
                { color: colors.text },
              ]}
            >
              Verificar
            </Text>

            <Text
              style={[
                styles.subtitle,
                { color: colors.textSecondary },
              ]}
            >
              Comprueba si un modelo ya forma parte de tu colección.
            </Text>
          </View>
        </View>

        {/* Escáner de códigos de barras */}
        <View
          style={[
            styles.scannerCard,
            { backgroundColor: colors.backgroundElement },
          ]}
        >
          {!permission ? (
            <Text
              style={[
                styles.scannerDescription,
                { color: colors.textSecondary },
              ]}
            >
              Comprobando permisos de la cámara...
            </Text>
          ) : !permission.granted ? (
            <>
              <SymbolView
                name={{
                  ios: 'camera.fill',
                  android: 'photo_camera',
                }}
                tintColor={colors.iconAccent}
                size={64}
              />

              <Text
                style={[
                  styles.scannerTitle,
                  { color: colors.textAccent },
                ]}
              >
                Acceso a la cámara
              </Text>

              <Text
                style={[
                  styles.scannerDescription,
                  { color: colors.textSecondary },
                ]}
              >
                Necesitamos permiso para utilizar la cámara y
                escanear el código de barras del vehículo.
              </Text>

              <Pressable
                onPress={requestPermission}
                style={({ pressed }) => [
                  styles.actionButton,
                  { backgroundColor: colors.backgroundSelected },
                  pressed && styles.pressed,
                ]}
              >
                <Text
                  style={[
                    styles.actionButtonText,
                    { color: colors.textAccent },
                  ]}
                >
                  Permitir acceso a la cámara
                </Text>
              </Pressable>
            </>
          ) : (
            <>
              {/* Cámara activa mientras no se detecte un código */}
              {!scannedCode && (
                <>
                  <CameraView
                    style={styles.camera}
                    facing="back"
                    barcodeScannerSettings={{
                      barcodeTypes: [
                        'ean13',
                        'ean8',
                        'upc_a',
                        'upc_e',
                      ],
                    }}
                    onBarcodeScanned={({ data }) =>
                      handleBarcodeScanned(data)
                    }
                  />

                  <Text
                    style={[
                      styles.cameraInstruction,
                      { color: colors.text },
                    ]}
                  >
                    Coloca el código de barras dentro de la cámara.
                  </Text>
                </>
              )}

              {/* Resultado de la consulta */}
              {scannedCode && (
                <View style={styles.resultContainer}>
                  <SymbolView
                    name={{
                      ios: 'barcode',
                      android: 'qr_code',
                    }}
                    tintColor={colors.iconAccent}
                    size={36}
                  />

                  <Text
                    style={[
                      styles.scannerTitle,
                      { color: colors.textAccent },
                    ]}
                  >
                    Código detectado
                  </Text>

                  <Text
                    style={[
                      styles.scannedCode,
                      { color: colors.text },
                    ]}
                  >
                    {scannedCode}
                  </Text>

                  {/* Estado de la consulta */}
                  {lookupLoading ? (
                    <Text
                      style={[
                        styles.resultDescription,
                        { color: colors.textSecondary },
                      ]}
                    >
                      Consultando tu colección...
                    </Text>
                  ) : lookupError ? (
                    <Text
                      style={[
                        styles.resultDescription,
                        { color: colors.textSecondary },
                      ]}
                    >
                      {lookupError}
                    </Text>
                  ) : scannedCar ? (
                    <>
                      {/* Vehículo encontrado */}
                      <SymbolView
                        name={{
                          ios: 'checkmark.circle.fill',
                          android: 'check_circle',
                        }}
                        tintColor="#4CAF50"
                        size={42}
                      />

                      <Text
                        style={[
                          styles.resultTitle,
                          { color: colors.textAccent },
                        ]}
                      >
                        ¡Ya lo tienes!
                      </Text>

                      <View
                        style={[
                          styles.carDetails,
                          { backgroundColor: colors.backgroundSelected },
                        ]}
                      >
                        <Text
                          style={[
                            styles.carName,
                            { color: colors.text },
                          ]}
                        >
                          {scannedCar.name}
                        </Text>

                        <Text
                          style={[
                            styles.resultDescription,
                            { color: colors.textSecondary },
                          ]}
                        >
                          Marca: {brandName}
                        </Text>

                        <Text
                          style={[
                            styles.resultDescription,
                            { color: colors.textSecondary },
                          ]}
                        >
                          Cantidad: {scannedCar.quantity}
                        </Text>
                      </View>
                    </>
                  ) : (
                    <>
                      {/* Vehículo no encontrado */}
                      <SymbolView
                        name={{
                          ios: 'xmark.circle.fill',
                          android: 'cancel',
                        }}
                        tintColor="#E57373"
                        size={42}
                      />

                      <Text
                        style={[
                          styles.resultTitle,
                          { color: colors.textAccent },
                        ]}
                      >
                        No está en tu colección
                      </Text>

                      <Text
                        style={[
                          styles.resultDescription,
                          { color: colors.textSecondary },
                        ]}
                      >
                        No encontramos este código de barras
                        entre tus vehículos registrados.
                      </Text>
                    </>
                  )}

                  {/* Volver a escanear */}
                  {!lookupLoading && (
                    <Pressable
                      onPress={resetScanner}
                      style={({ pressed }) => [
                        styles.actionButton,
                        { backgroundColor: colors.backgroundSelected },
                        pressed && styles.pressed,
                      ]}
                    >
                      <Text
                        style={[
                          styles.actionButtonText,
                          { color: colors.textAccent },
                        ]}
                      >
                        Escanear otro código
                      </Text>
                    </Pressable>
                  )}
                </View>
              )}
            </>
          )}
        </View>

        {/* Indicador del funcionamiento */}
        <View style={styles.infoSection}>
          <SymbolView
            name={{
              ios: 'info.circle',
              android: 'info',
            }}
            tintColor={colors.iconAccent}
            size={22}
          />

          <Text
            style={[
              styles.infoText,
              { color: colors.textSecondary },
            ]}
          >
            Esta modalidad solamente consulta tu colección.
            No agrega ni modifica ningún vehículo.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
// #endregion

// #region Estilos
/**
 * Estilos de la pantalla de verificación.
 */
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
  resultContainer: {
    width: '100%',
    alignItems: 'center',
    gap: Spacing.three,
  },
  scannedCode: {
    fontFamily: Fonts.bold,
    fontSize: 20,
    textAlign: 'center',
  },
  resultTitle: {
    fontFamily: Fonts.bold,
    fontSize: 21,
    textAlign: 'center',
  },
  resultDescription: {
    fontFamily: Fonts.regular,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  carDetails: {
    width: '100%',
    padding: Spacing.three,
    borderRadius: 16,
    alignItems: 'center',
    gap: Spacing.two,
  },
  carName: {
    fontFamily: Fonts.bold,
    fontSize: 18,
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
// #endregion

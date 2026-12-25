import { useCallback, useState } from 'react';
import { useFocusEffect, useRouter } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Fonts, Spacing } from '@/constants/theme';
import { useAppTheme } from '@/contexts/theme-context';
import { getBrands, type Brand } from '@/database/brand-queries';
import { useCars } from '@/hooks/useCars';

/**
 * Pantalla de inventario de Coleccionador de Carros.
 *
 * Muestra los modelos registrados en SQLite o el estado vacío
 * cuando el usuario todavía no ha agregado ningún carro.
 */
export default function CollectionScreen() {
  // Permite navegar hacia la pantalla de Ajustes.
  const router = useRouter();

  // Obtiene los colores del tema seleccionado en Ajustes.
  const { colors } = useAppTheme();

  // Obtiene los modelos registrados en SQLite.
  const {
    cars,
    isLoading,
    error,
    refreshCars,
  } = useCars();

  // Almacena las marcas registradas en SQLite.
  const [brands, setBrands] = useState<Brand[]>([]);

  // Controla la carga de las marcas.
  const [isLoadingBrands, setIsLoadingBrands] = useState(true);

  // Almacena posibles errores al consultar las marcas.
  const [brandsError, setBrandsError] = useState<string | null>(null);

  // #region Actualizar colección al entrar en la pantalla
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      // Consultar nuevamente los modelos registrados.
      refreshCars().catch(() => {});

      // Consultar las marcas registradas.
      const loadBrands = async () => {
        try {
          setIsLoadingBrands(true);
          setBrandsError(null);

          const result = await getBrands();

          if (isActive) {
            setBrands(result);
          }
        } catch (error) {
          if (isActive) {
            setBrandsError(
              error instanceof Error
                ? error.message
                : 'No se pudieron cargar las marcas.'
            );
          }
        } finally {
          if (isActive) {
            setIsLoadingBrands(false);
          }
        }
      };

      loadBrands();

      return () => {
        isActive = false;
      };
    }, [refreshCars])
  );
  // #endregion

  // #region Relacionar modelos con sus marcas
  const getBrandName = (brandId: number): string => {
    return brands.find((brand) => brand.id === brandId)?.name
      ?? 'Marca desconocida';
  };
  // #endregion

  // #region Renderizado de la pantalla
  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        { backgroundColor: colors.background },
      ]}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.container}>

          {/* Encabezado con el título y el acceso a Ajustes */}
          <View style={styles.header}>
            <View style={styles.headerTop}>
              <Text
                style={[
                  styles.title,
                  { color: colors.textAccent },
                ]}
              >
                Mi colección
              </Text>

              {/* Acceso directo a la pantalla de Ajustes */}
              <Pressable
                onPress={() => router.push('/settings')}
                style={({ pressed }) => [
                  styles.settingsButton,
                  {
                    backgroundColor: colors.backgroundElement,
                  },
                  pressed && styles.pressed,
                ]}
                accessibilityRole="button"
                accessibilityLabel="Abrir ajustes"
              >
                <SymbolView
                  name={{
                    ios: 'gearshape.fill',
                    android: 'settings',
                    web: 'settings',
                  }}
                  tintColor={colors.textAccent}
                  size={30}
                />
              </Pressable>
            </View>

            <Text
              style={[
                styles.subtitle,
                { color: colors.textSecondary },
              ]}
            >
              Aquí encontrarás todos los carros que hayas
              registrado.
            </Text>
          </View>

          {/* Indicador de carga */}
          {(isLoading || isLoadingBrands) && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator
                size="large"
                color={colors.textAccent}
              />

              <Text
                style={[
                  styles.loadingText,
                  { color: colors.textSecondary },
                ]}
              >
                Cargando colección...
              </Text>
            </View>
          )}

          {/* Mensaje de error al consultar los datos */}
          {!isLoading && !isLoadingBrands && (error || brandsError) && (
            <View
              style={[
                styles.messageCard,
                { backgroundColor: colors.backgroundElement },
              ]}
            >
              <SymbolView
                name={{
                  ios: 'exclamationmark.circle',
                  android: 'error_outline',
                  web: 'error_outline',
                }}
                tintColor={colors.textAccent}
                size={32}
              />

              <Text
                style={[
                  styles.messageText,
                  { color: colors.textSecondary },
                ]}
              >
                {error ?? brandsError}
              </Text>
            </View>
          )}

          {/* Estado vacío de la colección */}
          {!isLoading &&
            !isLoadingBrands &&
            !error &&
            !brandsError &&
            cars.length === 0 && (
              <View
                style={[
                  styles.emptyCard,
                  { backgroundColor: colors.backgroundElement },
                ]}
              >
                {/* Ilustración de las banderas y el automóvil */}
                <Image
                  source={require('../../../assets/images/collection.png')}
                  style={styles.collectionImage}
                  resizeMode="contain"
                  accessibilityLabel="Automóvil con banderas de carrera"
                />

                {/* Mensaje del estado vacío */}
                <Text
                  style={[
                    styles.cardTitle,
                    { color: colors.textAccent },
                  ]}
                >
                  Tu colección está vacía
                </Text>

                <Text
                  style={[
                    styles.description,
                    { color: colors.textSecondary },
                  ]}
                >
                  Cuando agregues tus primeros carros, aparecerán aquí.
                </Text>
              </View>
            )}

          {/* Lista de modelos registrados */}
          {!isLoading &&
            !isLoadingBrands &&
            !error &&
            !brandsError &&
            cars.length > 0 && (
              <View style={styles.carsContainer}>
                {cars.map((car) => (
                  <View
                    key={car.id}
                    style={[
                      styles.carCard,
                      { backgroundColor: colors.backgroundElement },
                    ]}
                  >
                    {/* Fotografía del modelo */}
                    <View
                      style={[
                        styles.carImageContainer,
                        { backgroundColor: colors.background },
                      ]}
                    >
                      {car.imageUri ? (
                        <Image
                          source={{ uri: car.imageUri }}
                          style={styles.carImage}
                          resizeMode="contain"
                          accessibilityLabel={`Fotografía de ${car.name}`}
                        />
                      ) : (
                        <SymbolView
                          name={{
                            ios: 'car.side',
                            android: 'directions_car',
                            web: 'directions_car',
                          }}
                          tintColor={colors.textSecondary}
                          size={42}
                        />
                      )}
                    </View>

                    {/* Información del modelo */}
                    <View style={styles.carInfo}>
                      <Text
                        style={[
                          styles.carName,
                          { color: colors.text },
                        ]}
                        numberOfLines={2}
                      >
                        {car.name}
                      </Text>

                      <Text
                        style={[
                          styles.carBrand,
                          { color: colors.textAccent },
                        ]}
                        numberOfLines={1}
                      >
                        {getBrandName(car.brandId)}
                      </Text>

                      {car.year !== null && (
                        <Text
                          style={[
                            styles.carYear,
                            { color: colors.textSecondary },
                          ]}
                        >
                          Año {car.year}
                        </Text>
                      )}
                    </View>

                    {/* Cantidad de unidades del modelo */}
                    <View
                      style={[
                        styles.quantityBadge,
                        { backgroundColor: colors.background },
                      ]}
                    >
                      <Text
                        style={[
                          styles.quantityValue,
                          { color: colors.textAccent },
                        ]}
                      >
                        {car.quantity}
                      </Text>

                      <Text
                        style={[
                          styles.quantityLabel,
                          { color: colors.textSecondary },
                        ]}
                      >
                        {car.quantity === 1 ? 'Unidad' : 'Unidades'}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            )}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
  // #endregion
}

/**
 * Estilos de la pantalla de colección.
 */
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.five,
    paddingBottom: Spacing.four,
  },
  header: {
    gap: Spacing.two,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontFamily: Fonts.display,
    fontSize: 34,
  },
  settingsButton: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
  },
  subtitle: {
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 24,
  },
  loadingContainer: {
    marginTop: Spacing.five,
    padding: Spacing.five,
    alignItems: 'center',
    gap: Spacing.two,
  },
  loadingText: {
    fontFamily: Fonts.regular,
    fontSize: 14,
  },
  messageCard: {
    marginTop: Spacing.five,
    padding: Spacing.four,
    borderRadius: 20,
    alignItems: 'center',
    gap: Spacing.two,
  },
  messageText: {
    fontFamily: Fonts.regular,
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
  },
  emptyCard: {
    marginTop: Spacing.five,
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: 24,
    alignItems: 'center',
    gap: Spacing.two,
  },
  collectionImage: {
    width: '100%',
    aspectRatio: 475 / 375,
    maxHeight: 280,
  },
  cardTitle: {
    fontFamily: Fonts.display,
    fontSize: 23,
    textAlign: 'center',
  },
  description: {
    fontFamily: Fonts.regular,
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
  },
  carsContainer: {
    marginTop: Spacing.five,
    gap: Spacing.three,
  },
  carCard: {
    minHeight: 120,
    padding: Spacing.three,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  carImageContainer: {
    width: 90,
    height: 90,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  carImage: {
    width: '100%',
    height: '100%',
  },
  carInfo: {
    flex: 1,
    gap: Spacing.one,
  },
  carName: {
    fontFamily: Fonts.bold,
    fontSize: 16,
    lineHeight: 22,
  },
  carBrand: {
    fontFamily: Fonts.medium,
    fontSize: 14,
  },
  carYear: {
    fontFamily: Fonts.regular,
    fontSize: 13,
  },
  quantityBadge: {
    minWidth: 62,
    paddingVertical: Spacing.two,
    paddingHorizontal: Spacing.one,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityValue: {
    fontFamily: Fonts.bold,
    fontSize: 21,
  },
  quantityLabel: {
    fontFamily: Fonts.regular,
    fontSize: 10,
    textAlign: 'center',
  },
});

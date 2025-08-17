import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen({ navigation }: any) {
  return (
    <SafeAreaView className="flex-1 bg-slate-900">
      <View className="flex-1 items-center justify-center p-4">
        <Text className="text-4xl font-bold text-center text-white mb-8">
          🏠 Pantalla Principal
        </Text>

        <View className="bg-slate-700 rounded-lg shadow-lg p-6 w-full items-center mb-6">
          <Text className="text-xl text-teal-300 font-semibold mb-2">
            ¡Bienvenido!
          </Text>
          <Text className="text-sm text-gray-300 text-center mb-4">
            Esta es tu pantalla de inicio. Desde aquí puedes navegar a otras
            secciones.
          </Text>
        </View>

        {/* Botones de navegación */}
        <View className="w-full space-y-4">
          <TouchableOpacity
            className="bg-blue-600 p-4 rounded-lg w-full"
            onPress={() => navigation.navigate("Profile")}
          >
            <Text className="text-white text-center font-semibold text-lg">
              Ir a Perfil
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-green-600 p-4 rounded-lg w-full"
            onPress={() => navigation.navigate("Settings")}
          >
            <Text className="text-white text-center font-semibold text-lg">
              Configuración
            </Text>
          </TouchableOpacity>
        </View>

        <View className="mt-auto">
          <Text className="text-gray-400 text-sm mt-4">
            Desarrollado con ❤️ y React Navigation
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

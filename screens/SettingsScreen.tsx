import React, { useState } from "react";
import { View, Text, TouchableOpacity, Switch } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SettingsScreen({ navigation }: any) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [autoSync, setAutoSync] = useState(false);

  return (
    <SafeAreaView className="flex-1 bg-slate-900">
      <View className="flex-1 p-4">
        {/* Header */}
        <View className="flex-row items-center mb-6">
          <TouchableOpacity
            className="bg-slate-700 p-3 rounded-lg mr-4"
            onPress={() => navigation.goBack()}
          >
            <Text className="text-white">← Atrás</Text>
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-white">Configuración</Text>
        </View>

        {/* Settings Sections */}
        <View className="space-y-6">
          {/* Account Section */}
          <View className="bg-slate-800 rounded-lg p-4">
            <Text className="text-white text-lg font-semibold mb-4">
              👤 Cuenta
            </Text>

            <TouchableOpacity
              className="flex-row justify-between items-center py-3 border-b border-slate-600"
              onPress={() => navigation.navigate("Profile")}
            >
              <Text className="text-gray-300">Mi Perfil</Text>
              <Text className="text-gray-400">→</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row justify-between items-center py-3">
              <Text className="text-gray-300">Cambiar Contraseña</Text>
              <Text className="text-gray-400">→</Text>
            </TouchableOpacity>
          </View>

          {/* Preferences Section */}
          <View className="bg-slate-800 rounded-lg p-4">
            <Text className="text-white text-lg font-semibold mb-4">
              ⚙️ Preferencias
            </Text>

            <View className="flex-row justify-between items-center py-3 border-b border-slate-600">
              <Text className="text-gray-300">Notificaciones</Text>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: "#374151", true: "#10b981" }}
                thumbColor={notifications ? "#f3f4f6" : "#9ca3af"}
              />
            </View>

            <View className="flex-row justify-between items-center py-3 border-b border-slate-600">
              <Text className="text-gray-300">Modo Oscuro</Text>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: "#374151", true: "#10b981" }}
                thumbColor={darkMode ? "#f3f4f6" : "#9ca3af"}
              />
            </View>

            <View className="flex-row justify-between items-center py-3">
              <Text className="text-gray-300">Sincronización Automática</Text>
              <Switch
                value={autoSync}
                onValueChange={setAutoSync}
                trackColor={{ false: "#374151", true: "#10b981" }}
                thumbColor={autoSync ? "#f3f4f6" : "#9ca3af"}
              />
            </View>
          </View>

          {/* About Section */}
          <View className="bg-slate-800 rounded-lg p-4">
            <Text className="text-white text-lg font-semibold mb-4">
              ℹ️ Acerca de
            </Text>

            <TouchableOpacity className="flex-row justify-between items-center py-3 border-b border-slate-600">
              <Text className="text-gray-300">Términos de Servicio</Text>
              <Text className="text-gray-400">→</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row justify-between items-center py-3 border-b border-slate-600">
              <Text className="text-gray-300">Política de Privacidad</Text>
              <Text className="text-gray-400">→</Text>
            </TouchableOpacity>

            <View className="py-3">
              <Text className="text-gray-300">Versión de la App</Text>
              <Text className="text-gray-500 text-sm">1.0.0</Text>
            </View>
          </View>

          {/* Logout Button */}
          <TouchableOpacity
            className="bg-red-600 p-4 rounded-lg"
            onPress={() => navigation.navigate("Home")}
          >
            <Text className="text-white text-center font-semibold text-lg">
              Cerrar Sesión
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

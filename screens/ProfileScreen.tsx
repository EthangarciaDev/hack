import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen({ navigation }: any) {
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
          <Text className="text-2xl font-bold text-white">Mi Perfil</Text>
        </View>

        {/* Profile Info */}
        <View className="items-center mb-8">
          <View className="bg-gradient-to-r from-blue-500 to-purple-500 w-24 h-24 rounded-full items-center justify-center mb-4">
            <Text className="text-white text-3xl font-bold">JD</Text>
          </View>
          <Text className="text-white text-2xl font-bold">Juan Pérez</Text>
          <Text className="text-gray-400 text-lg">Desarrollador Mobile</Text>
        </View>

        {/* Profile Stats */}
        <View className="bg-slate-800 rounded-lg p-6 mb-6">
          <Text className="text-white text-lg font-semibold mb-4">
            Estadísticas
          </Text>
          <View className="flex-row justify-around">
            <View className="items-center">
              <Text className="text-blue-400 text-2xl font-bold">25</Text>
              <Text className="text-gray-400">Proyectos</Text>
            </View>
            <View className="items-center">
              <Text className="text-green-400 text-2xl font-bold">150</Text>
              <Text className="text-gray-400">Commits</Text>
            </View>
            <View className="items-center">
              <Text className="text-purple-400 text-2xl font-bold">8</Text>
              <Text className="text-gray-400">Apps</Text>
            </View>
          </View>
        </View>

        {/* Profile Options */}
        <View className="space-y-3">
          <TouchableOpacity className="bg-slate-700 p-4 rounded-lg flex-row justify-between items-center">
            <Text className="text-white text-lg">Editar Perfil</Text>
            <Text className="text-gray-400">→</Text>
          </TouchableOpacity>

          <TouchableOpacity
            className="bg-slate-700 p-4 rounded-lg flex-row justify-between items-center"
            onPress={() => navigation.navigate("Settings")}
          >
            <Text className="text-white text-lg">Configuración</Text>
            <Text className="text-gray-400">→</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

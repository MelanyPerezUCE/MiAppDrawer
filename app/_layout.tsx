import { Drawer } from "expo-router/drawer";
import 'react-native-gesture-handler';

export const unstable_settings = {
  drawer: true,
};

export default function RootLayout() {
  return (
    <Drawer>
      <Drawer.Screen 
        name="drawer/home"
        options={{ title: "Inicio" }}
      />
      <Drawer.Screen 
        name="drawer/profile"
        options={{ title: "Perfil" }}
      />
    </Drawer>
  );
}

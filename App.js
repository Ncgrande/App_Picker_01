import React from "react";
import { View, Text, Image } from "react-native";

import Conteudo from "./src/components/Conteudo";
import { estilos } from "./src/styleSheet/estilos";

export default function App() {

  return (

    <View style={estilos.container}>

      <View style={estilos.topo}></View>

      <View style={estilos.cabecalho}>

        <Image
          source={require("./assets/celular.png")}
          style={estilos.imagem}
        />

        <Text style={estilos.titulo}>
          Componente Picker
        </Text>

      </View>

      <Conteudo />

    </View>
  );
}
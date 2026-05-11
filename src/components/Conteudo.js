import React, { useState } from "react";
import { View, Text, TouchableHighlight, TextInput } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { estilos } from "../styleSheet/estilos";

function Conteudo() {

    const [nome, setNome] = useState('');
    const [linguagem, setLinguagem] = useState('Python');
    const [mensagem, setMensagem] = useState('');

    function mostrarMensagem() {

        if (nome == "") {
            setMensagem("Por favor, Digite seu nome!");
        }
        else {
            setMensagem(`Olá ${nome}, a sua linguagem de programação favorita é ${linguagem}`);
        }
    }

    return (

        <View style={estilos.conteudo}>

            <Text style={estilos.tituloConteudo}>
                Escolha Linguagem Favorita
            </Text>

            <TextInput
                placeholder="Digite seu nome"
                style={estilos.inputNome}
                value={nome}
                onChangeText={setNome}
            />

            <Text style={estilos.textoPicker}>
                Escolha uma linguagem:
            </Text>

            <Picker
                selectedValue={linguagem}
                style={estilos.picker}
                onValueChange={(itemValue) => setLinguagem(itemValue)}
            >
                <Picker.Item label="Python" value="Python" />
                <Picker.Item label="Java" value="Java" />
                <Picker.Item label="JavaScript" value="JavaScript" />
                <Picker.Item label="C#" value="C#" />
                <Picker.Item label="PHP" value="PHP" />
            </Picker>

            <TouchableHighlight
                style={estilos.botao}
                underlayColor="#3e8e41"
                onPress={mostrarMensagem}
            >
                <Text style={estilos.textoBotao}>
                    Confirmar
                </Text>
            </TouchableHighlight>

            <Text style={estilos.mensagem}>
                {mensagem}
            </Text>

        </View>
    );
}

export default Conteudo;
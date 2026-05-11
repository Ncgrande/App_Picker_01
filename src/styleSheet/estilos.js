import { StyleSheet } from "react-native";

export const estilos = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: '#8feb87',
    },

    topo: {
        backgroundColor: '#8feb87',
        height: 25,
    },

    cabecalho: {
        backgroundColor: '#b295e9',
        alignItems: 'center',
        padding: 25,
    },

    imagem: {
        width: 100,
        height: 100,
        resizeMode: 'contain',
        marginBottom: 10,
    },

    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#51109b',
    },

    conteudo: {
        flex: 1,
        alignItems: 'center',
        paddingTop: 30,
    },

    tituloConteudo: {
        fontSize: 18,
        marginBottom: 20,
    },

    inputNome: {
        backgroundColor: '#fff',
        width: '85%',
        height: 45,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 20,
    },

    textoPicker: {
        fontSize: 16,
        marginBottom: 10,
    },

    picker: {
        backgroundColor: '#fff',
        width: '85%',
        marginBottom: 20,
    },

    botao: {
        backgroundColor: '#4CAF50',
        width: '85%',
        padding: 15,
        borderRadius: 5,
        alignItems: 'center',
        marginBottom: 20,
    },

    textoBotao: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },

    mensagem: {
        fontSize: 18,
        textAlign: 'center',
        paddingHorizontal: 20,
    },

});
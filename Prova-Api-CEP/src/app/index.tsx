import Api from '@/services/api';
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
export default function App(){
    const[cep, setCep] = useState("")
    const[bairro, setBairro] = useState("")
    const[localidade, setLocalidade] = useState("")
    const[uf, setUf] = useState("")

     async function buscarCep(){
        if(cep == ""){
          Alert.alert("Cep invalido")
          setCep("")
        }
        try{
            const response = await Api.get(`/${cep}/json/`)
            setBairro(response.data.bairro)
            setLocalidade(response.data.localidade)
            setUf(response.data.uf)
        }catch(error){
            console.log("Erro" + error)
        }
    }
return(
    <View style={styles.containerPrincipal}>
        <View style={styles.containerCep}>
          <TextInput
            style={{
               borderColor:"#000000", borderWidth:2, width:200,
            fontSize:18 , marginTop:20,marginEnd:20, borderRadius:10}}
            value={cep}
         onChangeText={(texto) => setCep(texto)}
           placeholder="Cep"
            />
           <TouchableOpacity style={styles.button} onPress={buscarCep}>
            <Text style={styles.textButton}>Buscar</Text>
            </TouchableOpacity>
        <TextInput
        style={styles.caixaTexto}
            value={bairro}
            onChangeText={(texto) => setBairro(texto)}
            placeholder="bairro"
            />
        
         <TextInput
         style={styles.caixaTexto}
            value={localidade}
            onChangeText={(texto) => setLocalidade(texto)}
            placeholder="localidade"
            />
        <TextInput
        style={styles.caixaTexto}
            value={uf}
            onChangeText={(texto) => setUf(texto)}
            placeholder="uf"
            />
        </View>
    </View>
)
}

const styles = StyleSheet.create({
    containerPrincipal:{
        flex:1,
        flexDirection:"column"
    },
    containerCep:{
        flexDirection:"row",
        height: 100,
        margin: 20,
    },
    button:{
        backgroundColor:"#018786",
        width:120,
        height:70,
        marginTop:30,
        marginEnd:20,
        borderRadius:10,
        padding: 20,
    },
    textButton:{
        color:"#FFFFFF",
        fontWeight:"bold",
        alignSelf:"center",
    },
    caixaTexto:{
        borderColor:"#00000",
        borderWidth:2,
        padding:15,
        fontSize:18,
        borderRadius:10,
        marginTop:10,
        marginEnd:10,
    }
})
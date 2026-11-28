import {TextInput, Text, StyleSheet} from 'react-native'


export const CustomInput = ({CEP, setValue, value}) => {
  return (
    <>
      <Text>{CEP}</Text>
      <TextInput 
        style={estilo.styleInput} 
        onChangeText={setValue}
        value={value}
      />  
    </>
  )
}


const estilo = StyleSheet.create({
  styleInput: {
    height: 52,
    width: 200,
    borderWidth: 1,
    borderRadius: 8
  },
})
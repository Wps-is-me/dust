import {
    View, Text, StyleSheet, TextInput, Image, TouchableOpacity, 

} from "react-native";
import {
    useState
}from "react"

export default function app() {
    const [Email,setEmail] = useState("");
    const [Senha,setSenha] = useState("");
    const [autenticado, setAutenticado] =  useState(false);
    const [tentativas,atualizarTentativa] = useState(0);
    const bloqueado = tentativas >= 5;

    const url = autenticado === true
    ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSswwvA9WWb2e3ZfFOEMZHik4jQ9MgJGCEDbg&s  "
    : "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg?t=1769844435  "

    /*if (autenticado === true) {
        url = ""
    }*/
        

    function login(email, senha) {
        atualizarTentativa(tentativa + 1)
        if (email === "admin@com.br" && senha ==="super") {
            setAutenticado (true);
        } else {
            setAutenticado (false);
        }
    };

    return (
        <View style={styles.container}>
            <Image
                width={100}
                height={200}
                source={{
                    uri: url
            }}
                style={styles.image}
            />
            {autenticado &&(
             <View style = {{ backgraundColor: "green", borderRadius:4,paddingHorizontal: 24, paddingVestical:8,}}>
            <Text style = {{ color:"white"}}>Voce esta autenticado!</Text>
            </View>
)}

            {bloqueado &&(
             <View style = {{ backgraundColor: "red", borderRadius:4,paddingHorizontal: 24, paddingVestical:8,}}>
            <Text style = {{ color:"white"}}>Voce esta bloqueado!</Text>
            </View>
)}

                <TextInput
                     style={styles.input}
                     placeholder= "digite seu nome"
                     value={Email}
                     onChangeText={((textoDigitado) => setEmail(textoDigitado))}
                     />
                     <Text>Bem-vindo, {Email}!!</Text>


            <TextInput value={Email} onChangeText={((textoDigitado) => setEmail(textoDigitado))} laceholder="Email" style={styles.entrada} />

            <TextInput value={Senha} onChangeText={((textoDigitado) => setSenha(textoDigitado))} placeholder="senha" style={styles.entrada} secureTextEnter />

            {(!autenticado || !bloqueado) && (
                <TouchableOpacity 
                    styles={styles.button} 
                    onPress={() => login(Email, Senha)}
                >
                        <Text style={styles.texto}>Entrar</Text>
                </TouchableOpacity>    

             )}   

        </View>
    );
};
// CTRL + J para abrir o teminal,
//  e npm start para iniciar
const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent:"center",
        paddingHorizontal:60,
        backgroundColor:"white"
    
    },
    texto:{
        color: "#fff",
        frontSize:24,
        frontweight: "bold",
        marginbottom:20,
        width:"100%",
        paddingVestical:12,
        paddinHorizontal:16,
        marginTop:12,


        
    },
    button:{
        backgroundColor:"#4caf50",
        paddingVestical:10,
        paddingHorizontal:20,
        borderRadius:100,
        marginTop:100,

    },
    entrada:{
        windth:"100%",
        height:40,
        backgroundColor:"#6d6d6d",
        bordercolor:"#ccc",
        borderwidth:1,
        borderRadius:5,
        frontSize:16,
        color:"#333",
        padding:10,
        marginbottom:10,
        shadowOpacity:0.1,
        shadowRadios:1,
        elevation:1,        

    },
    image:{
        borderRadius:100,
        marginBotton:64,

    }



         

});

/*exemplos : {
    borderwidth: 1,
    borderRadius: 1,
    borderColor: "#ff0000",
    backgroundColor: "#ffff"
    justifyContent:"center",
    alignItems: "center",
    margin: 1,
    margintop: 1,
    paddingLeft:1,
    padding:1,
    frontSize:1,
    frontWeight:"bold",
    color:"black"
    }*/ 
   
   
   
 
 ////////////////////////////////////////////////////////////////////////
 
    /*
   import {useState} from "react";
   import { View, TextInput, StyleSheet, Image, TouchableOpacity, Text } from "react-native"
   
   export default function App() {
    const[count,setCount]=useState(0);

 /* return (
    <View style={styles.container}>
        <View style={style.texto}>cliques: {count}</View>
        <Button
         title="adicionar"
         onpress={() => setCount(count + 1)}
         />

      <Image
        width={100}
        height={100}
        source={{
          
        }}
        style={styles.logo}
      />

      <TextInput style={styles.input} placeholder="Email" />
      <TextInput style={styles.input} placeholder="Senha" />

      <TouchableOpacity 
        style={styles.button}>
         onPress={() => login (email,senha)}   
        <Text style={styles.texto}>Entrar</Text>
        
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32
  },
   logo: {
    borderRadius: "100%",
    marginBottom: 42,
    width: 100,
    height: 100
  },
   input: {
    backgroundColor: "#dfdfdf",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 16,
    marginTop: 12,
    width: "100%"
  },
   button: {
    backgroundColor: "#7610db",
    padding: 16,
    marginTop: 100,
    borderRadius: 100,
    paddingHorizontal: 68
  },
  texto: {
    color: "#FFF",
    fontSize: 18
  }
})


 import React, { useState} from "react";
 import {View, Text, Button, StyleSheet, TextInput}  from "react-native";

 export default function contador() {

//     const [nome, setNome] = useState('');
//     return (
//         <View style={styles.container}>
//             <TextInput
//             style={styles.input}
//             placeholder= "digite seu nome"
//             value={nome}
//             onChangeText={((textoDigitado) => setNome(textoDigitado))}
//             />
//             <Text>Bem-vindo, {nome}!!</Text>
//             </View>

//      );
      
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//     paddingHorizontal: 32
//   },
//    logo: {
//     borderRadius: "100%",
//     marginBottom: 42,
//     width: 100,
//     height: 100
//   },
//    input: {
//     backgroundColor: "#dfdfdf",
//     paddingVertical: 12,
//     paddingHorizontal: 16,
//     borderRadius: 16,
//     marginTop: 12,
//     width: "100%"
//   },
//    button: {
//     backgroundColor: "#7610db",
//     padding: 16,
//     marginTop: 100,
//     borderRadius: 100,
//     paddingHorizontal: 68
//   },
//   texto: {
//     color: "#FFF",
//     fontSize: 18
//   }



// })























    /*

    return (/*
        <View style={styles.container}>
            <Text /style={Styles.texto}>Cliques: {count}</Text>
            <Button 
              title="adicionar" 
            onPress={() => setCount(count + 1 )}
            />*/
            
            
       /* </View>*/  
 // );
//}
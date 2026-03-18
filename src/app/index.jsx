// import {
//     View, Text, StyleSheet, TextInput, Image, TouchableOpacity, 

// } from "react-native";
// import {
//     useState
// }from "react"

// export default function app() {
//     const [Email,setEmail] = useState("");
//     const [Senha,setSenha] = useState("");
//     const [autenticado, setAutenticado] =  useState(false);
//     const [tentativas,atualizarTentativa] = useState(0);
//     const bloqueado = tentativas >= 5;

//     const url = autenticado === true
//     ? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSswwvA9WWb2e3ZfFOEMZHik4jQ9MgJGCEDbg&s  "
//     : "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg?t=1769844435  "

//     /*if (autenticado === true) {
//         url = ""
//     }*/


//     function login(email, senha) {
//         atualizarTentativa(tentativa + 1)
//         if (email === "admin@com.br" && senha ==="super") {
//             setAutenticado (true);
//         } else {
//             setAutenticado (false);
//         }
//     };

//     return (
//         <View style={styles.container}>
//             <Image
//                 width={100}
//                 height={200}
//                 source={{
//                     uri: url
//             }}
//                 style={styles.image}
//             />
//             {autenticado &&(
//              <View style = {{ backgraundColor: "green", borderRadius:4,paddingHorizontal: 24, paddingVestical:8,}}>
//             <Text style = {{ color:"white"}}>Voce esta autenticado!</Text>
//             </View>
// )}

//             {bloqueado &&(
//              <View style = {{ backgraundColor: "red", borderRadius:4,paddingHorizontal: 24, paddingVestical:8,}}>
//             <Text style = {{ color:"white"}}>Voce esta bloqueado!</Text>
//             </View>
// )}

//                 <TextInput
//                      style={styles.input}
//                      placeholder= "digite seu nome"
//                      value={Email}
//                      onChangeText={((textoDigitado) => setEmail(textoDigitado))}
//                      />
//                      <Text>Bem-vindo, {Email}!!</Text>


//             <TextInput value={Email} onChangeText={((textoDigitado) => setEmail(textoDigitado))} laceholder="Email" style={styles.entrada} />

//             <TextInput value={Senha} onChangeText={((textoDigitado) => setSenha(textoDigitado))} placeholder="senha" style={styles.entrada} secureTextEnter />

//             {(!autenticado || !bloqueado) && (
//                 <TouchableOpacity 
//                     styles={styles.button} 
//                     onPress={() => login(Email, Senha)}
//                 >
//                         <Text style={styles.texto}>Entrar</Text>
//                 </TouchableOpacity>    

//              )}   

//         </View>
//     );
// };
// // CTRL + J para abrir o teminal,
// //  e npm start para iniciar
// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         alignItems: "center",
//         justifyContent:"center",
//         paddingHorizontal:60,
//         backgroundColor:"white"

//     },
//     texto:{
//         color: "#fff",
//         frontSize:24,
//         frontweight: "bold",
//         marginbottom:20,
//         width:"100%",
//         paddingVestical:12,
//         paddinHorizontal:16,
//         marginTop:12,



//     },
//     button:{
//         backgroundColor:"#4caf50",
//         paddingVestical:10,
//         paddingHorizontal:20,
//         borderRadius:100,
//         marginTop:100,

//     },
//     entrada:{
//         windth:"100%",
//         height:40,
//         backgroundColor:"#6d6d6d",
//         bordercolor:"#ccc",
//         borderwidth:1,
//         borderRadius:5,
//         frontSize:16,
//         color:"#333",
//         padding:10,
//         marginbottom:10,
//         shadowOpacity:0.1,
//         shadowRadios:1,
//         elevation:1,        

//     },
//     image:{
//         borderRadius:100,
//         marginBotton:64,

//     }





// });

// /*exemplos : {
//     borderwidth: 1,
//     borderRadius: 1,
//     borderColor: "#ff0000",
//     backgroundColor: "#ffff"
//     justifyContent:"center",
//     alignItems: "center",
//     margin: 1,
//     margintop: 1,
//     paddingLeft:1,
//     padding:1,
//     frontSize:1,
//     frontWeight:"bold",
//     color:"black"
//     }*/ 




//  ////////////////////////////////////////////////////////////////////////

//     /*
//    import {useState} from "react";
//    import { View, TextInput, StyleSheet, Image, TouchableOpacity, Text } from "react-native"

//    export default function App() {
//     const[count,setCount]=useState(0);

//  /* return (
//     <View style={styles.container}>
//         <View style={style.texto}>cliques: {count}</View>
//         <Button
//          title="adicionar"
//          onpress={() => setCount(count + 1)}
//          />

//       <Image
//         width={100}
//         height={100}
//         source={{

//         }}
//         style={styles.logo}
//       />

//       <TextInput style={styles.input} placeholder="Email" />
//       <TextInput style={styles.input} placeholder="Senha" />

//       <TouchableOpacity 
//         style={styles.button}>
//          onPress={() => login (email,senha)}   
//         <Text style={styles.texto}>Entrar</Text>

//       </TouchableOpacity>
//     </View>
//   )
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


//  import React, { useState} from "react";
//  import {View, Text, Button, StyleSheet, TextInput}  from "react-native";

//  export default function contador() {

// //     const [nome, setNome] = useState('');
// //     return (
// //         <View style={styles.container}>
// //             <TextInput
// //             style={styles.input}
// //             placeholder= "digite seu nome"
// //             value={nome}
// //             onChangeText={((textoDigitado) => setNome(textoDigitado))}
// //             />
// //             <Text>Bem-vindo, {nome}!!</Text>
// //             </View>

// //      );

// // }

// // const styles = StyleSheet.create({
// //   container: {
// //     flex: 1,
// //     justifyContent: "center",
// //     alignItems: "center",
// //     paddingHorizontal: 32
// //   },
// //    logo: {
// //     borderRadius: "100%",
// //     marginBottom: 42,
// //     width: 100,
// //     height: 100
// //   },
// //    input: {
// //     backgroundColor: "#dfdfdf",
// //     paddingVertical: 12,
// //     paddingHorizontal: 16,
// //     borderRadius: 16,
// //     marginTop: 12,
// //     width: "100%"
// //   },
// //    button: {
// //     backgroundColor: "#7610db",
// //     padding: 16,
// //     marginTop: 100,
// //     borderRadius: 100,
// //     paddingHorizontal: 68
// //   },
// //   texto: {
// //     color: "#FFF",
// //     fontSize: 18
// //   }



// // })























//     /*

//     return (/*
//         <View style={styles.container}>
//             <Text /style={Styles.texto}>Cliques: {count}</Text>
//             <Button 
//               title="adicionar" 
//             onPress={() => setCount(count + 1 )}
//             />*/


//        /* </View>*/  
//  // );
// //}


import { useState } from "react";
import { View, StyleSheet, Text, TouchableOpacity, TextInput,KeyboardAvoidingView } from "react-native";








export default function App() {
 
  const [lista, setLista] = useState([])

  const [email, setEmail] = useState(0);
  const [nome, setNome] = useState(0);
  const [telefone, setTelefone] = useState(0);
  const [submitted, setSubmitted] = useState(false);


  const canSubmit = Boolean(nome && email && telefone);
  
 function submitForm ( nome, email , telefone) {
  if( submitted === true) 
    return null;
  if ( email.includes("@") === false) return null;
  
  if (nome.leath <3) return null;
   
  const formulario = {
    nome: nome,
    email: email,
    telefone: telefone,
  };
 
  setLista ([...lista, formulario]);
  setNome ('');
  setEmail ('');
  setTelefone ('');
  setSubmitted (true);

 }



  return (
    <View style={styles.container}>
      <View style={styles.badge}>
        <Text style={styles.badgeTexto}>formulário</Text>
      </View>


      <View style={styles.header}>
        <Text style={styles.title}>Entre em contato</Text>
        <Text style={styles.subtitle}>preencha os campos abaixos com a informaçao</Text>
      </View>
 

  
      <KeyboardAvoidingView behavior="padding">

      <View styles={styles.card}>
        <View style={styles.grupo}>
          <Text style={styles.label}>Nome completo</Text>
          <TextInput
            style={styles.input}
            placeholder="digite seu nome"
            value={nome}
            onChange={(texto) => setNome(texto)}
            textContentType="name"

          />
        </View>

        <View style={styles.grupo}>
          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input}
            laceholder="digite seu email"
            value={email}
            onChange={(texto) => setEmail(texto)}
            keyboardType="email-address"
          />
        </View>

        <View style={styles.grupo}>
          <Text style={styles.label}>telefone</Text>
          <TextInput style={styles.input}
            placeholder="digite seu telefone"
            value={telefone}
            onChange={(texto) => setTelefone(texto)}
            keyboardType="number-pad"
          />
        </View>

        <TouchableOpacity disabled={!canSubmit}
        style={{
          marginTop: 8,
          backgroundColor: submitted ? "#54e054" : "#111827",
          borderRadius: 16,
          paddingVertical: 16,
          alignItems: 'center',
          justifyContent: 'center',}}

        onPress={() =>  submitForm (nome, email,telefone)}>

          <Text style={styles.buttonText}> {submitted ? "informaçao salvas!" : (canSubmit ? "!Enviar" : "preencha as informações")}</Text>
        </TouchableOpacity>
      </View>
      </KeyboardAvoidingView>
    </View>
  );
};


const styles = StyleSheet.create({
  flex: {},
  container: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 32,
    justifyContent: 'center',
    flex: 1,
    backgroundColor: '#F7F8FA',
  },
  header: {
    marginBottom: 24,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#E8EEF9',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 14,
  },
  badgeTexto: {
    color: '#3B82F6',
    fontSize: 12,
    fontWeight: '700'
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#6B7280',
    lineHeight: 22,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.06,
    shadowRadius: 18,
    elevation: 4,
  },
  grupo: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#111827',
  },
  button: {
    
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
});
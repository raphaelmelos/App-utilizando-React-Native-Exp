import { View, StyleSheet, Text, Button, TouchableOpacity } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useState, useRef } from "react";

export default function Foto(props) {

    const [facing , setFacing] = useState('back');
    const [permission, requestPermission] = useCameraPermissions();
    const cameraRef = useRef(null);

    if (!permission)
    {
        return <View/>
    }

    if (!permission.granted){
        return (
            <View style={styles.container}>
                <Text style={styles.mensagem} >O App necessita uma permissão para acessar a câmera </Text>
                <Button title="Solicitar Permissão para Câmera"  onPress={requestPermission}  />
            </View>
        )
    }

    function virarCamera() {
        setFacing(current => (current== 'back' ? 'front' : 'back'));
    }
    
    const tirarFoto = async() => {
        if (cameraRef.current)
        {
            const newPhoto = await cameraRef.current.takePictureAsync();
            props.onFotoTirada(newPhoto);
        }
    }
    
    
    return(
        <View style={styles.container}>
            <CameraView 
                style={styles.camera}
                facing={facing}
                ref={cameraRef}
            >
                <View style={styles.buttonContainer}>
                    <TouchableOpacity style={styles.button} onPress={virarCamera}>
                        <Text style={styles.textbutton}>Virar Câmera</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} onPress={tirarFoto}>
                        <Text style={styles.textbutton}>Tirar Foto</Text>
                    </TouchableOpacity>
                </View>

            </CameraView>

        </View>
    );

}

const styles = StyleSheet.create({

    container : {
        flex: 1,
        justifyContent: 'center'
    },
    camera : {
        flex:1
    },
    mensagem: {
        textAlign: 'center',
        paddingBottom: 10
    },
    buttonContainer : {
        flex: 1,
        flexDirection: 'row',
        backgroundColor: 'transparent',
        margin: 64
    },
    button: {
        flex: 1,
        alignSelf: 'flex-end',
        alignItems: 'center'
    },
    textbutton: {
        fontSize : 18,
        fontWeight : 'bold',
        color: 'white'
    }


})
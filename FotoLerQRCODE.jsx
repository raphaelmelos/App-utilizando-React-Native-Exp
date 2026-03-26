import { View, StyleSheet } from "react-native";
import { CameraView } from "expo-camera";

export default function FotoLerQRCODE(props){

    return(
        <View style={styles.container}>

            <CameraView 
                style={styles.cameraestilo}
                facing="back"
                barcodeScannerSettings={
                    {
                        barcodeTypes: 'qr',
                    }
                }
                onBarcodeScanned={
                    ( {data}) => {
                        if (data) {
                          props.retornarQRCDOE(data);
                        }
                    }
                }
            
            />

        </View>
    );

}

const styles = StyleSheet.create({
   container : {
     flex: 1,
     backgroundColor: '#ffffff',
     alignItems: 'center',
     justifyContent: 'center',
     rowGap: 20
   },
   cameraestilo: {
     position: 'absolute',
     width: 300,
     height: 300
   }
});

import { StyleSheet, Text, View, Button, Image} from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import QRCode from 'react-native-qrcode-svg';
import Foto from './Foto';

export default function App() {

  const [isvisible, setVisible] = useState(false);
  const [isvisibleQRCODE, setVisibleQRCODE] = useState(false);
  const [photo, setPhoto] = useState(null);

  const ajustarFoto = (dados) => {
    setPhoto(dados);
    setVisible(false);
  }

  const abrirCamera = () => {
    setVisible(!isvisible);
    setVisibleQRCODE(false);
  }

  const abrirQRCODE = () => {
    setVisible(false);
    setVisibleQRCODE(!isvisibleQRCODE);
  }

  return (
    <SafeAreaView style={styles.areasafe}>
         <View style={{alignItems: 'center' , marginBottom: 10}}>
            { photo && (
              <Image 
                source={{uri:photo.uri}}  
                style= {styles.foto}
              />
            )}  
         </View>
         <View style={{margintop: 10}}>
            <Button 
              title = {isvisible ? "Fechar Câmera" : "Abrir Câmera"}
              onPress = {abrirCamera}
            />            
        </View>
        <View style={{margintop: 20}}>
            <Button 
              title = {isvisibleQRCODE ? "Fechar QRCODE" : "Abrir QRCODE"}
              onPress = {abrirQRCODE}
            />            
        </View>


        {isvisible && <Foto onFotoTirada={ajustarFoto}/>}

        {isvisibleQRCODE &&
            <View style={{alignItems:'center'}} >
                <QRCode
                   size={200}
                   color="red"
                   backgroundColor="white"
                   value="https://g1.globo.com/" 
                />
            </View>
      
        }    

    </SafeAreaView>

  
  );
}

const styles = StyleSheet.create({
  foto: {
    height: 240,
    width: '90%',
    resizeMode: 'contain',
  },
  areasafe: {
    flex: 1,
    marginTop: 80
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

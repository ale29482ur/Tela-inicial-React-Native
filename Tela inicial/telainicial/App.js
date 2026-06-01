import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.menu}>
        <TouchableOpacity>
          <MaterialIcons name="menu" size={30} color="black" />
        </TouchableOpacity>
        <Text style={{ fontSize: 20 }}>Área de Trabalho</Text>
        <TouchableOpacity>
          <FontAwesome name="user-circle" size={30} color="black" />
        </TouchableOpacity>
      </View>

      <View style={styles.mainlogoportal}>
        <View style={styles.logoportal}>
          <Image 
              source={require('./assets/unifat.png')} 
              style={styles.logoportalimg} 
            />
        </View>
        <Text style={{fontSize: 30, fontWeight: 900}}>Unifat</Text>
      </View>

      <View style={styles.mainlogos}>
        <View style={styles.fileira1}>

          <TouchableOpacity style={[styles.logo1, {backgroundColor: '#2da36c'}]}>
          <Image 
              source={require('./assets/blog.png')} 
              style={{width: 50, height: 50}} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.logo1, {backgroundColor: '#ff9100ff'}]}>
          <Image 
              source={require('./assets/notification.png')} 
              style={{width: 50, height: 50}} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.logo1, {backgroundColor: '#bf16e0'}]}>
          <Image 
              source={require('./assets/time.png')} 
              style={{width: 50, height: 50}} 
            />
          </TouchableOpacity>

        </View>
        <View style={styles.fileira1}>

          <TouchableOpacity style={[styles.logo1, {backgroundColor: '#ce1919'}]}>
          <Image 
              source={require('./assets/map.png')} 
              style={{width: 50, height: 50}} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.logo1, {backgroundColor: '#274eb8'}]}>
          <Image 
              source={require('./assets/chat.png')} 
              style={{width: 50, height: 50}} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.logo1, {backgroundColor: '#196919'}]}>
          <Image 
              source={require('./assets/list.png')} 
              style={{width: 50, height: 50}} 
            />
          </TouchableOpacity>

        </View>
        <View style={styles.fileira1}>

          <TouchableOpacity style={[styles.logo1, {backgroundColor: '#cca21a'}]}>
            <Image 
              source={require('./assets/info.png')} 
              style={{width: 50, height: 50}} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.logo1, {backgroundColor: '#30b31f'}]}>
            <Image 
              source={require('./assets/user.png')} 
              style={{width: 50, height: 50}} 
            />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.logo1, {backgroundColor: '#c94040'}]}>
            <Image 
              source={require('./assets/newspaper.png')} 
              style={{width: 50, height: 50}} 
            />
          </TouchableOpacity>

        </View>
      </View>
      <View style={styles.textfinal}>
          <Text style={{fontSize: 20, marginTop: 250}}>©Unifat</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 0,
    display: 'flex',
    dColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  menu: {
    marginTop: 25,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBlock: 20,
    width: '100%',
    paddingInline: 30,
    backgroundColor: '#f5f5f5'
  },
  mainlogos: {
  flex: 1,
  width: '100%',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 10,
  marginTop: 275
},

fileira1: {
  display: 'flex',
  flexDirection:'row',
  justifyContent: 'center',
  alignItems: 'center',
  
},

logo1: {
  justifyContent: 'center',
  alignItems: 'center',
  width: 135,
  height: 155,
  borderRadius: 10,
  backgroundColor: 'red'
},
 mainlogoportal: {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center'
 },
 logoportal: {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  marginTop: 40
 },
 logoportalimg: {
  width:300,
  height: 100
 }
});

import React from 'react';
import {View, StyleSheet, Text, ImageBackground, Image, TouchableHighlight, TouchableOpacity, AsyncStorage } from 'react-native';
import { Entypo, 
    EvilIcons} from '@expo/vector-icons';
import BadgeCom from '../components/Badge';
import { Badge } from 'react-native-elements';
import axios from 'axios';


class Header extends React.Component {
    constructor(props) {
        super(props);
        
    }
 
    render() {
        profileToken = AsyncStorage.getItem('responseToken');
        console.log('profileToken', profileToken);
        
        return (
            <ImageBackground source={require('../../assets/Images/header.png')} style={{ width: '100%', height: 90, resizeMode:'cover', flexDirection: 'row'}}>
                <View style={styles.container}>
                
                        <View style={styles.headerContent}>
                            <TouchableOpacity onPress={() => { this.props.navigation.openDrawer()}}>
                                <Entypo name="menu" style={styles.menuIconCss}/>
                                {/* <Image
                                        style={{ width: 32, height: 32 }}
                                        source={{uri: 'https://png.icons8.com/ios/2x/menu-filled.png'}}
                                /> */}
                            </TouchableOpacity>
                        </View>
                        <View style={{flex:1}}>
                            <Image style={styles.logoCss} source={require('../../assets/Images/pray-where-logo.png')} />
                        </View>

                        {/* <View style={{flex:1/3}}>
                            {profileToken == null ? null : <EvilIcons name="user" style={{ alignSelf:'flex-end', color:'#fff', fontSize:35}}/>}
                           
                        </View> */}
                        <View style={styles.headerContentRight}>
                            
                            <Image style={styles.notifyIconCss} source={require('../../assets/Images/earthNew.png')} />

                            <Badge status="error" containerStyle={{ position: 'absolute', top: 1, right: -2, padding: 0 }} />
                        </View>
                    </View>
              
            </ImageBackground>

        );
    }
}

export default Header;


const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        paddingTop: 10,
        paddingLeft: 10,
        paddingRight: 10,

    },
    headerContent: {
        flex: 1
    },
    headerContentRight: {
        flex: 1,
    },
    logoCss: {
        height: 50,
        width: '100%',
        resizeMode: 'contain',
        marginTop: 10,
        paddingLeft:40,
        // marginLeft:20,
    },
    menuIconCss: {
        fontSize: 35,
        color: '#fff',
        paddingTop: 5,
        paddingLeft: 5,
        paddingRight: 5,
    },
    notifyIconCss: {
        height: 20,
        width: 20,
        paddingTop: 8,
        paddingLeft: 5,
        paddingRight: 8,
        alignSelf: 'flex-end',
        position: 'relative'
    }
});
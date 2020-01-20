import React from 'react';
import { View, StyleSheet, Text, TouchableHighlight} from 'react-native';
import { Entypo, Ionicons, MaterialIcons  } from '@expo/vector-icons';
import { Badge } from 'react-native-elements';
import Tabs from './Tabs';
class AnotherHeader extends React.Component{
    state={
        backgroundColor:"#F36523",

    }
    
    render(){
        return(
                <View style={{ width: '100%', height: 110, flexDirection: 'row', backgroundColor:'#F36523', position:'relative', zIndex:10}}>
                    <View style={styles.container}>
                            <View style={{flex:1, flexDirection:'row'}}>
                                <View style={styles.headerContent}> 
                                    <TouchableHighlight onPress={() => { this.props.navigation.openDrawer()}}>
                                        <Entypo name="menu" style={[styles.menuIconCss, {backgroundColor: this.state.backgroundColor}]}/>
                                    </TouchableHighlight>
                                
                                </View>
                                <View style={{flex:5, borderColor:'red'}}>
                                    <Text style={{color:'#fff', fontWeight:'normal', fontSize:18, textAlign:'center', paddingTop:25, paddingRight:40}}>Community Questions</Text>
                                </View>
                            </View>
                        <Tabs/>
                   
                        <View style={styles.headerContentRight}>
                           
                        </View>
                        
                    </View>
                       
                </View>
        )
    }
}

export default AnotherHeader;



const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        // flexDirection: 'row',
        paddingTop: 10,
        paddingLeft:10,
        paddingRight: 10,

    },
    row:{
        flex:1,
        flexDirection:'row'
    },
    headerContent:{
        flex: 1,
        // marginBottom:20
    },
    headerCenter:{
        flex:6,
        alignItems: 'center',
        justifyContent: 'center',
         marginTop:25,
        // paddingTop:10,
    },
    headerTitleCss:{
        color:'#fff',
        fontSize:18,
        fontWeight:'bold',
    },
    headerContentRight:{
        flex: 1,
    },

    menuIconCss:{
        fontSize:33,
        color: '#fff',
        paddingTop:20,
        paddingLeft:5,
        paddingRight:5,
        paddingBottom:10
    },

    tabCss:{
        padding:8,
        color:'#fff',
        backgroundColor:'rgba(175, 73, 25, .9)',
        height:30,
        fontSize:12

    }

});
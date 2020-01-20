import React from 'react';
import { View, StyleSheet, Text, TouchableHighlight} from 'react-native';
import { Entypo} from '@expo/vector-icons';
class TextHeader extends React.Component{
    
    
    render(){
        return(
                // <View style={{ width: '100%', height: 90, flexDirection: 'row', backgroundColor:'#F36523', position:'relative', zIndex:10}}>
                //     <View style={styles.container}>
                //         <View style={styles.headerContent}> 
                            
                //             <AntDesign name="arrowleft" style={{ fontSize:25, color:'#fff'}}  onPress={() => this.props.navigation.goBack()} />
                        
                //         </View>
                //         <View style={styles.headerCenter}>
                           
                //            <Text style={styles.headerTitleCss}>{this.props.title}</Text>


                          
                //         </View>   
                       
                //     </View>
                       
                // </View>
                <View style={{ width: '100%', flexDirection: 'row', backgroundColor:'#F36523', height:80}}>
                    <View style={styles.container}>
                        <View style={styles.headerContent}> 
                            <TouchableHighlight onPress={() => { this.props.navigation.openDrawer()}}>
                                <Entypo name="menu" style={styles.menuIconCss}/>
                            </TouchableHighlight>
                        
                        </View>
                    
                    </View>
                   
                </View>
        )
    }
}

export default TextHeader;



const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        paddingTop: 10,
        paddingLeft:10,
        paddingRight: 10,

    },
 
    headerContentRight:{
        flex: 1,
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
        paddingTop:5,
        paddingLeft:5,
        paddingRight:5,
        // marginBottom:15
    },

});
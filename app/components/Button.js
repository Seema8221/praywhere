import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import {
    StackNavigator,
  } from 'react-navigation';


class Button extends React.Component {
    constructor(props) {
        super(props);
    }   

    render() {
        
        return (
            <View>  
                
                    <Text style={styles.borderBtn}>
                        {this.props.Text}
                    </Text>
            
            </View>
        )
    }
}

export default Button;

const styles = StyleSheet.create({
    borderBtn:{
        borderWidth:1,
        borderColor:'#D3D1D2',
        paddingTop:3,
        paddingBottom:3,
        paddingRight:10,
        paddingLeft:10,
        fontSize:10,
        borderRadius: 7,
        
    },
})
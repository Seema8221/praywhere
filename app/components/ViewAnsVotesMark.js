import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';


class ViewAnsVotesMark extends React.Component{
    constructor(props) {
        super(props);
    }    

    render(){
    //  const { navigate } = this.props.navigation;
     console.log('Component this.props.navigation',  this.props.navigation);
        return(
            <View>
                <TouchableOpacity style={styles.circleCss}>
                    <Text style={styles.txtPadding}>
                        26</Text>
                </TouchableOpacity>
            </View>
        );
    }
}
export default ViewAnsVotesMark;


const styles = StyleSheet.create({
    circleCss: {
       borderWidth:1,
       borderColor:'#EEEFF3',
       borderRadius:50,
       height:30,
       width:30


    },
    txtPadding:{
        fontSize:12,
        padding:5
    }
})
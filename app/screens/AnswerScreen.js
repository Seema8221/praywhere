import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity, Image, TextInput, ScrollView} from 'react-native';
import {getAnswerDisplay, setAnswerProp, dataStatusAnsDislay} from '../redux/actions/answerScreen';
import { connect } from 'react-redux';
import {NavigationEvents} from 'react-navigation';
import { Divider } from 'react-native-elements';
import Loader from '../components/Loader';

class AnswerScreen extends React.Component{
    componentDidMount(){
        this.props.getAnswerDisplay(this.props.navigation.getParam('itemId'));
        this.props.dataStatusAnsDislay();
        console.log('this.props.navigation.getParam', this.props.navigation.getParam('itemId'));
    }
    backNavigationApiCall=()=>{
        this.props.getAnswerDisplay(this.props.navigation.getParam('itemId'));
        this.props.dataStatusAnsDislay();

    }
    render(){
        const {payloadAllAnswer, isloadingAllAnswers}  = this.props;
        let ansArray = [];
        let quesData = '';
        if(isloadingAllAnswers){
            ansArray = payloadAllAnswer.length <= 0 ? [] : payloadAllAnswer.data.message
            quesData = payloadAllAnswer.length <= 0 ? [] : payloadAllAnswer.data.message[0].description
            console.log('ansArray', ansArray);
           console.log('ansArray', ansArray.length);
           console.log('quesData', quesData);
        }
        
        return(
            <View style={styles.container}>
                <ScrollView contentContainerStyle={styles.contentContainer}>
                    {/* <NavigationEvents onWillFocus={this.backNavigationApiCall} /> */}
                    {!isloadingAllAnswers ? <Loader/> :
                        <View style={styles.col}>
                            <View style={styles.row}>
                                <Text style={{flex:1, color:'#C1C1C1', fontWeight:'bold', fontSize:18, marginTop:10, marginRight:0, paddingRight:0, flexWrap:'wrap',}}>Ques:</Text>
                                <Text style={styles.questionCss}>{quesData}?</Text>
                            </View>
                            {ansArray.map((multiAnsRecieve)=>(
                            
                                    <View style={[styles.row, {marginTop:10}]}>
                                            <Text style={{fontSize:22, color:'#C1C1C1', marginTop:3}}>{'\u2022'}</Text>
                                            <Text style={styles.ansCss}>{multiAnsRecieve.answer == null ? <Text>No Answer</Text>: multiAnsRecieve.answer}</Text>
                                    </View>
                            ))}
                        
                        </View>
                    }

                </ScrollView>
            </View>

        )
    }
}

// export default AnswerScreen;

function mapStateToProps(state){
    const{payloadAllAnswer, isloadingAllAnswers} = state.answerReducer;
    console.log('state.answerReducer', state.answerReducer);
    console.log('AnswerPayload', payloadAllAnswer);
    console.log('isLoadingComplete', isloadingAllAnswers);
    return{
        payloadAllAnswer:payloadAllAnswer,
        isloadingAllAnswers:isloadingAllAnswers
    }
    
}
export default connect(
    mapStateToProps, {getAnswerDisplay, setAnswerProp, dataStatusAnsDislay}
)(AnswerScreen);

const styles = StyleSheet.create({
    container: {
        flex: 1,
       alignItems: 'flex-start',
    //    justifyContent: 'center',
       paddingHorizontal:20,
        paddingVertical:20,
   },
   contentContainer: {
        paddingVertical: 30,
        borderTopLeftRadius:100,
        backgroundColor:'#fff'
    },
   col:{
       flex:1,
       flexDirection:'column',

   },
   questionCss:{
       fontSize:22,
       color:'#551A8B',
       fontWeight:'bold',
       flex:1,
       paddingLeft:0,
       marginLeft:0,
       alignSelf:'flex-start',

   },
   ansCss:{
       fontSize:18,
       fontWeight:'600',
       color:'#63737E',
       paddingVertical:5,
       marginVertical:0,
       paddingLeft:20,
   },
   row:{
       flex:1,
       flexDirection:'row',
   }
})
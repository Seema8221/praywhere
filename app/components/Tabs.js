import React from 'react';
import { View, StyleSheet, Text} from 'react-native';
import { Badge } from 'react-native-elements';
import {openCloseDataGet, openCloseProps, dataStats} from '../redux/actions/openCloseResolved';

class Tabs extends React.Component{
    componentDidMount(){
      
    }
    GetOpenData=()=>{
        console.log('GetOpenData');
        
    }
   
    render(){
        return(
          <View style={styles.headerCenter}>
                           
          <Text style={styles.headerTitleCss}>{this.props.title}</Text>
           <View style={[styles.row, {marginTop:5}]}>
               <Text style={[styles.tabCss, {borderTopLeftRadius:5, borderBottomLeftRadius:5}]} onPress={this.GetOpenData()}>
                   All
               </Text>
               <Text style={[styles.tabCss, {marginLeft:1, marginRight:1, position:'relative'}]}>
                   Open
                 
                  
               </Text>
                   <Badge status="primary" containerStyle={{ position: 'absolute', top: 6, left:63, zIndex:2, padding:0}}/>
                  
               <Text style={[styles.tabCss, {marginRight:1, position:'relative'}]}>
                   Resolved
               </Text>
                   <Badge status="success" containerStyle={{ position: 'absolute', top: 6, left:130, zIndex:2, padding:0}}/>
               <Text style={[styles.tabCss, {marginRight:1, position:'relative'}]}>
                   Closed
               </Text>
                   <Badge status="warning" containerStyle={{ position: 'absolute', top: 5, right:90, zIndex:2, padding:0}}/>

               <Text style={[styles.tabCss, {borderTopRightRadius:5, borderBottomRightRadius:5, position:'relative'}]}>
                   Unanswered
               </Text>
                   <Badge status="error" containerStyle={{ position: 'absolute', top: 5, right:0, zIndex:2, padding:0}}/>


           </View>
       </View> 

        )
    }
}

export default Tabs;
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
  row:{
      flex:1,
      flexDirection:'row'
  },
  headerContent:{
      flex: 1,
      marginBottom:20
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
      marginBottom:15
  },

  tabCss:{
      padding:8,
      color:'#fff',
      backgroundColor:'rgba(175, 73, 25, .9)',
      height:30,
      fontSize:12

  }

});
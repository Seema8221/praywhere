import React from 'react';
import { View, ActivityIndicator, StyleSheet, Text} from 'react-native';
import Spinner from 'react-native-loading-spinner-overlay';
class Loader extends React.Component
{
    state = {
        spinner: true
      };
    
      componentDidMount() {
        setInterval(() => {
          this.setState({
            spinner: this.state.spinner
          });
        });
      }
    render(){
        return(
            <View>
                 <Spinner
                    visible={this.state.spinner}
                    textContent={'Loading...'}
                    textStyle={styles.spinnerTextStyle}
                    type={'ThreeBounce'}
                    color={'#ffffff'}
                  
                  />
            </View>
        )
    }
}
const styles = StyleSheet.create({
    spinnerTextStyle: {
        color: '#FFF',
      },
  })
export default Loader;
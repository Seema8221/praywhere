import React from 'react';
import { Badge } from 'react-native-elements';
import {View} from 'react-native';
import PropTypes from 'prop-types';

class BadgeCom extends React.Component{
    render(){
        
        return(
            <View>
                <Badge status={this.props.status} value={this.props.value}/>
            </View>
            
        )
    }


}

export default BadgeCom;
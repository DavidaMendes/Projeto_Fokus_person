import { Pressable, StyleSheet, Text } from "react-native"

export const ResetButton = ({ onPress, isDisable}) =>{
    return(
        <Pressable 
            style={[
                styles.button,
                isDisable && styles.buttonDisabled
            ]}
            onPress={onPress} 
            disabled={isDisable}>
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
  button:{
    backgroundColor: '#305588',
    padding: 8,
    width: '40%',
    borderRadius: 32
  },
  buttonDisabled:{
    opacity: '0.4'
  },
  buttonText:{
    textAlign: "center",
    color: '#FFF',
    fontSize: 18
  }
})
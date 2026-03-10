import { Pressable, Text, StyleSheet } from "react-native"

export const ActionButton = ({ active, onPress, display }) =>{
    return(
        <Pressable 
            style={active ? styles.contextButtonActive : null}
            onPress={onPress}>
            <Text style={styles.contextButtonText}>{display}</Text>
        </Pressable>
    )
}

export const styles = StyleSheet.create({
  contextButtonText:{
    padding: 8,
    fontSize: 12.5,
    color: '#FFF'
  },
  contextButtonActive:{
    backgroundColor: '#144480',
    borderRadius: 8
  }
})
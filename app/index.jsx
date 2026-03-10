import { useRef, useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { FokusButton } from "../components/FokusButton";
import { ActionButton } from "../components/ActionButton";
import { Timer } from "../components/Timer";
import { ResetButton } from "../components/ResetButton";
import { IconPause, IconPlay } from "../components/Icons";

const pomodoro = [
  {
    id: 'focus',
    initialValue: 25 * 60,
    image: require("./pomodoro.png"),
    display: 'Foco' 
  },
  {
    id: 'short',
    initialValue: 5 * 60,
    image: require("./short.png"),
    display: 'Pausa curta' 
  },
  {
    id: 'long',
    initialValue: 15 * 60,
    image: require("./long.png"),
    display: 'Pausa longa' 
  },
]

/*
  Explicando funcoes:
  - toggleTimer: 
    - Cria um timer (id) atribui esse timer ao useRef, é como se ele criasse o timer no useRef (current = id, ex: current = 14)
    - Caso já exista um timer, ele anula o timer existente
  
  - toggleTimerType:
    - Ao trocar de layer entre a lista, o timer é reiniciado 
    - Setamos o novo timerType (nova layer)

  - clear:
    -  Reiniciar timer
*/

export default function Index() {

  const [timerType, setTimerType] = useState(pomodoro[0])
  const [seconds, setSeconds] = useState(pomodoro[0].initialValue)
  const [timerRunning, setTimerRunning] = useState(false)
  
  const canReset = !timerRunning && seconds !== timerType?.initialValue

  const timerRef = useRef(null)

  const clear = () => {
    if(timerRef.current != null){
      clearInterval(timerRef.current)
      timerRef.current = null
      setTimerRunning(false)
    }
  }

  const reset = () => {
    clear()
    setSeconds(timerType.initialValue)
  }

  const toggleTimerType = (newTimerType) => {
    setTimerType(newTimerType)
    setSeconds(newTimerType.initialValue)
    clear()
  }

  const toggleTimer = () => {
    if(timerRef.current){
      clear()
      // Aqui fica aberto para retornar o timerRef.current para um valor global de tempo total
      return
    }

    setTimerRunning(true)

    const id = setInterval(() => {
      setSeconds(seconds =>{
        if(seconds === 0){
          clear()
          return timerType.initialValue
        }
        return seconds - 1
      })
    },1000)
    timerRef.current = id
  }

  return (
    <View style={styles.container}>
      <Image source={timerType.image} style={styles.image}/>
      <View style={styles.actions}>
        <View style={styles.context}>
          {pomodoro.map(p => (
            <ActionButton 
              key={p.id}
              active={timerType.id === p.id}
              display={p.display}
              onPress={() => toggleTimerType(p)}/>
          ))}          
        </View>
        <Timer totalSeconds={seconds}/>
        <View style={styles.buttonsContainer}>
          <FokusButton
          onPress={toggleTimer}
          title={timerRunning ? 'Pausar' : 'Começar'}
          icon={timerRunning ? <IconPause/> : <IconPlay/>}
          />
        <ResetButton
          onPress={reset}
          isDisable={!canReset}
          />
        </View>        
      </View>
      <View style={styles.footer}>
        <Text style={styles.footerText}>App para estudos</Text>
      </View>
    </View>
  );
}

export const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: '#021123' ,
    gap: 40 /*Toda view é display:flex por padrão*/ 
  },
  actions:{
    padding: 24,
    backgroundColor: '#14448080', /*O 80 no fim do hexa indica 80% de opacidade*/
    width: '80%',
    borderRadius: 32,
    borderWidth: 2 ,
    borderColor: '#144480',
    gap: 32,
    justifyContent: 'center'
  },
  buttonsContainer:{
    flexDirection: 'row',
    gap: 5,
    justifyContent: 'space-around'
  },
  image:{
    padding: 50
  },
  footer: {
    width: '80%',
  },
  footerText: {
    textAlign: 'center',
    color: '#98A0A8',
    fontSize: 12.5
  },
  context:{
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  }
})

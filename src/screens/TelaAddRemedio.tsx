import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import React, { useContext, useEffect, useState } from 'react';
import { Alert, Image, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MedicationContext } from '../contexts/MedicationContext';
import { RootStackParamList } from '../navigation/AppNavigator';
import { MedicationPost } from '../types';

type AddMedScreenRouteProp = RouteProp<RootStackParamList, 'AddMed'>;

export default function AddMedScreen() {
  const navigation = useNavigation();
  const route = useRoute<AddMedScreenRouteProp>();
  const { addMed, editMed, getMedById } = useContext(MedicationContext);

  const medId = route.params?.medId;
  const isEditing = !!medId;

  // States do formulário
  const [nome, setNome] = useState('');
  const [idUser, setIdUser] = useState('3');
  const [dosagem, setDosagem] = useState('');
  const [unidade, setUnidade] = useState('Comprimidos');
  const [frequencia, setFrequencia] = useState('1'); 
  const [horarios, setHorarios] = useState<string[]>(['08:00']); // array de strings "HH:mm"

  // States do Calendário (Data)
  const [dataInicio, setDataInicio] = useState(new Date());
  const [dataFim, setDataFim] = useState<Date | null>(null);
  const [showPickerInicio, setShowPickerInicio] = useState(false);
  const [showPickerFim, setShowPickerFim] = useState(false);
  const [pickerIndexVisivel, setPickerIndexVisivel] = useState<number | null>(null);

  // Converte string "HH:mm" para um objeto Date
  const parseHora = (horaString: string): Date => {
    const [hours, minutes] = horaString.split(':').map(Number);
    const date = new Date();
    date.setHours(hours || 0, minutes || 0);
    return date;
  };
  
  // Converte um objeto Date para string "HH:mm"
  const formatarHora = (date: Date): string => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  // Formata a data
  const formatarData = (date: Date | null) => {
    if (!date) return 'dd-mm-aaaa';
    const dia = date.getDate().toString().padStart(2, '0');
    const mes = (date.getMonth() + 1).toString().padStart(2, '0');
    const ano = date.getFullYear();
    return `${dia}-${mes}-${ano}`;
  };

  // Efeito que ajusta a quantidade de horários
  useEffect(() => {
    const freqNum = parseInt(frequencia, 10) || 1;
    const qtdAtualHorarios = horarios.length;
    if (freqNum === qtdAtualHorarios) return;

    if (freqNum > qtdAtualHorarios) {
      const novosHorarios = [...horarios];
      for (let i = 0; i < freqNum - qtdAtualHorarios; i++) {
        novosHorarios.push('08:00'); 
      }
      setHorarios(novosHorarios);
    } else if (freqNum < qtdAtualHorarios) {
      setHorarios(horarios.slice(0, freqNum));
    }
  }, [frequencia]);

  // useEffect de Edição
  useEffect(() => {
    if (isEditing) {
      const med = getMedById(medId);
      if (med) {
        setNome(med.name);
        setDosagem(med.dosage.toString());
        setUnidade(med.unit);
        const freqNum = parseInt(med.frequency, 10) || 1;
        setFrequencia(freqNum.toString());
        setHorarios(med.schedules.map(s => s.time));
        setDataInicio(new Date(med.startDate));
        setDataFim(med.endDate ? new Date(med.endDate) : null);
      }
    }
  }, [medId, isEditing, getMedById]);

  const onChangeDataInicio = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowPickerInicio(Platform.OS === 'ios');
    if (selectedDate) setDataInicio(selectedDate);
  };
  const onChangeDataFim = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowPickerFim(Platform.OS === 'ios');
    if (selectedDate) setDataFim(selectedDate);
  };
  
  const onChangeHorario = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setPickerIndexVisivel(null);
    
    if (selectedDate && pickerIndexVisivel !== null) {
      const novaHoraFormatada = formatarHora(selectedDate);
      
      const novosHorarios = [...horarios];
      novosHorarios[pickerIndexVisivel] = novaHoraFormatada;
      setHorarios(novosHorarios);
    }
  };

  const handleSubmit = () => {
    if (!nome || !dosagem || horarios.length === 0) {
      Alert.alert("Erro", "Preencha pelo menos Nome, Dosagem e um Horário.");
      return;
    }
    const schedulesParaSalvar = horarios.map((time, index) => ({
      id: (index + 1).toString(), // começa em 1
      time: time
    }));
    const medData: Omit<MedicationPost, 'id'> = {
      usuario_id: parseInt(idUser),
      nome: nome,
      descricao: '',
      laboratorio: '',
      quantidade_por_dose: parseFloat(dosagem) || 0,
      unidade: unidade as any,
      estoque: 100,
      //frequency: `${frequencia}x ao dia`, 
      horarios: schedulesParaSalvar,
      data_inicio: dataInicio.toISOString().split("T")[0],
      data_termino: dataFim ? dataFim.toISOString().split("T")[0] : null,
    };
    if (isEditing) {
     // editMed({ ...medData, id: medId });
    } else {
      addMed(medData);
    }
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Header e Inputs de Nome, Dosagem, Unidade sem mudança */}
        <View style={styles.header}>
          <Text style={styles.title}>{isEditing ? 'Alterar Remédio' : 'Adicionar Remédio'}</Text>
          <Pressable onPress={() => navigation.goBack()}>
            <Text style={styles.backButton}>Voltar</Text>
          </Pressable>
        </View>

        <Text style={styles.label}>Nome do Remédio:</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Ex: Paracetamol" />
        <Text style={styles.label}>Dosagem:</Text>
        <TextInput style={styles.input} value={dosagem} onChangeText={setDosagem} placeholder="Ex: 2" keyboardType="numeric" />
        <Text style={styles.label}>Unidade:</Text>
        <TextInput style={styles.input} value={unidade} onChangeText={setUnidade} />

        {/* Input de Frequência */}
        <Text style={styles.label}>Frequência:</Text>
        <View style={styles.frequenciaContainer}>
          <TextInput 
            style={styles.inputFrequencia} 
            value={frequencia} 
            onChangeText={setFrequencia}
            keyboardType="numeric"
            maxLength={2}
          />
          <Text style={styles.frequenciaLabel}>x ao dia</Text>
        </View>

        {horarios.map((horario, index) => (
          <View key={index}>
            <Text style={styles.label}>Horário {index + 1}:</Text>
            <Pressable onPress={() => setPickerIndexVisivel(index)}>
              <View style={styles.inputFake}>
                <Text style={styles.inputFakeText}>{horario}</Text>
              </View>
            </Pressable>
          </View>
        ))}
        
        {/* Picker de Hora */}
        {pickerIndexVisivel !== null && (
          <DateTimePicker
            value={parseHora(horarios[pickerIndexVisivel])}
            mode="time"
            display={Platform.OS === 'ios' ? 'spinner' : 'clock'}
            onChange={onChangeHorario}
          />
        )}
        
        {/* Calendários (Data) */}
        <Text style={styles.label}>Data de Início:</Text>
        <Pressable onPress={() => setShowPickerInicio(true)}>
          <View style={styles.inputFake}>
            <Text style={styles.inputFakeText}>{formatarData(dataInicio)}</Text>
          </View>
        </Pressable>
        {showPickerInicio && (
          <DateTimePicker
            value={dataInicio}
            mode="date"
            display="calendar"
            onChange={onChangeDataInicio}
          />
        )}

        <Text style={styles.label}>Data de Fim (Opcional):</Text>
        <Pressable onPress={() => setShowPickerFim(true)}>
          <View style={styles.inputFake}>
            <Text style={styles.inputFakeText}>{formatarData(dataFim)}</Text>
          </View>
        </Pressable>
        {showPickerFim && (
          <DateTimePicker
            value={dataFim || new Date()}
            mode="date"
            display="calendar"
            onChange={onChangeDataFim}
          />
        )}

        <Pressable 
        style={[
          styles.button, 
          isEditing ? styles.buttonAlt : styles.buttonAdd 
        ]}
        onPress={handleSubmit}
        accessibilityLabel={isEditing ? 'Salvar Alterações' : 'Adicionar Remédio'}
      >
        <TextInput style={styles.invisibleInputs} value={idUser} onChangeText={setIdUser} placeholder="Ex: Paracetamol" />

        {isEditing ? (
            // Se estiver editando, mostre outra variação do botão
              <View style={styles.viewButton}>
              <Image
                source={require('../assets/images/Edit.png')}
                accessibilityLabel="Ícone de lista com lápis"
              />
              <Text style={styles.buttonText}>Salvar Alterações</Text>
            </View>
          ) : (
            <View style={styles.viewButton}>
              <Image
                source={require('../assets/images/plus.png')}
                accessibilityLabel="Circulo verde com sinal de mais branco dentro"
              />
              <Text style={styles.buttonText}>Adicionar Remédio</Text>
            </View>
          )}
        </Pressable>

      </ScrollView>
    </SafeAreaView>
  );
}

// Estilos
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 16 
  },
  title: { fontSize: 24, fontWeight: 'bold' },
  backButton: { fontSize: 18, color: '#007bff' },
  label: { 
    fontSize: 18, 
    fontFamily: 'Urbanist-Bold', 
    color: '#333', 
    marginTop: 20,
    marginLeft: 16
  },
  input: {
    fontFamily: 'Urbanist-Regular',
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#aaa',
    backgroundColor: '#f5f5f5',
    padding: 12,
    marginTop: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    minHeight: 48,
  },
  invisibleInputs: {
    fontFamily: 'Urbanist-Regular',
    display:  'none',
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#aaa',
    backgroundColor: '#f5f5f5',
    padding: 12,
    marginTop: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    minHeight: 48,
  },
  frequenciaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 8,
  },
  inputFrequencia: {
    fontFamily: 'Urbanist-Regular',
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#aaa',
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
    minHeight: 48,
    width: 80,
    textAlign: 'center',
  },
  frequenciaLabel: {
    fontFamily: 'Urbanist-Regular',
    fontSize: 18,
    marginLeft: 10,
  },
  inputFake: {
    fontFamily: 'Urbanist-Regular',
    fontSize: 18,
    borderWidth: 1,
    borderColor: '#aaa',
    backgroundColor: '#f5f5f5',
    padding: 12,
    marginTop: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    minHeight: 48,
    justifyContent: 'center',
  },
  inputFakeText: {
    fontFamily: 'Urbanist-Regular',
    fontSize: 18,
    color: '#000',
  },
  button: { 
    minHeight: 48, 
    justifyContent: 'center', 
    alignItems: 'center', 
    borderRadius: 10,
    paddingHorizontal: 20, 
    margin: 16,
    flexDirection: 'row',
  },
  buttonAdd: { 
    backgroundColor: '#016e0bff',
    borderStyle: 'solid',
    borderColor: '#035f0bff',
    borderWidth: 2,
    minHeight: 60, 
    marginTop: 30 
  },
    buttonAlt: { 
    backgroundColor: '#2c91fdff',
    borderStyle: 'solid',
    borderColor: '#0375f0ff',
    borderWidth: 2,
    minHeight: 60, 
    marginTop: 30 
  },
  buttonText: { color: '#ffffffff', fontSize: 32, fontFamily: 'Urbanist-Regular', },
  viewButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  }
});
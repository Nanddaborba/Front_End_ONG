import React from 'react';
import {
  Modal,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import { styles } from '../style/modal';

export default function ModalMensagem({
  visible,
  mensagem,
  status,
  onClose
}) {

  return (

    <Modal
      transparent={true}
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
    >

      <View style={styles.modalOverlay}>

        <View style={styles.modalContainer}>

          <Text
            style={[
              styles.modalText,
              {
                color:
                  status === 'success'
                    ? 'green'
                    : 'red'
              }
            ]}
          >

            {mensagem}

          </Text>

          <TouchableOpacity
            onPress={onClose}
            style={styles.modalButton}
            activeOpacity={0.8}
          >

            <Text style={styles.modalButtonText}>
              OK!
            </Text>

          </TouchableOpacity>

        </View>

      </View>

    </Modal>

  );

}
import React, { ComponentProps } from 'react';
import { Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { styles } from './Profile.style';

// Extrai os nomes válidos de ícones do Feather
type FeatherIconName = ComponentProps<typeof Feather>['name'];

interface MenuItemProps {
  icone: FeatherIconName; 
  titulo: string;
  subtitulo: string;
  color?: string;
}

const MenuItem = ({ icone, titulo, subtitulo, color = "#FF6600" }: MenuItemProps) => (
  <TouchableOpacity style={styles.menuItem}>
    <View style={styles.menuIconBg}>
      {/* Agora o TypeScript reconhecerá 'icone' como um nome válido */}
      <Feather name={icone} size={20} color={color} />
    </View>
    <View style={styles.menuTextContainer}>
      <Text style={styles.menuTitle}>{titulo}</Text>
      <Text style={styles.menuSub}>{subtitulo}</Text>
    </View>
    <Feather name="chevron-right" size={20} color="#CCC" />
  </TouchableOpacity>
);

export default function Perfil() {
  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* CABEÇALHO LARANJA */}
        <View style={styles.headerOrange}>
          <View style={styles.headerTopRow}>
            <TouchableOpacity>
              <Feather name="arrow-left" size={24} color="#FFF" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Meu Perfil</Text>
            <View style={{ width: 24 }} />
          </View>

          <View style={styles.userInfoRow}>
            <Image 
              source={{ uri: 'https://randomuser.me/api/portraits/men/32.jpg' }} 
              style={styles.avatar} 
            />
            <View style={styles.userDetails}>
              <Text style={styles.userName}>Paulo Gabriel</Text>
              <Text style={styles.userEmail}>gpmorenogabriel@gmail.com</Text>
              <View style={styles.locationRow}>
                <Feather name="map-pin" size={12} color="#FFF" />
                <Text style={styles.userLocation}>Boa Vista, Recife</Text>
              </View>
            </View>
          </View>
        </View>

        {/* CARD DE ESTATÍSTICAS */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Pedidos</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>5</Text>
            <Text style={styles.statLabel}>Favoritos</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Avaliações</Text>
          </View>
        </View>

        {/* MENU: MINHA CONTA */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Minha Conta</Text>
          <MenuItem icone="shopping-bag" titulo="Meus Pedidos" subtitulo="Acompanhe suas compras" />
          <MenuItem icone="heart" titulo="Favoritos" subtitulo="Lojas e produtos salvos" />
          <MenuItem icone="map-pin" titulo="Endereços" subtitulo="Gerencie seus endereços" />
          <MenuItem icone="star" titulo="Avaliações" subtitulo="Suas avaliações de lojas" />
        </View>

        {/* MENU: CONFIGURAÇÕES */}
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>Configurações</Text>
          <MenuItem icone="bell" titulo="Notificações" subtitulo="Preferências de alertas" />
          <MenuItem icone="settings" titulo="Configurações" subtitulo="Conta e privacidade" />
          <MenuItem icone="help-circle" titulo="Ajuda" subtitulo="Central de suporte" />
        </View>

        {/* BOTÃO DE SAIR */}
        <TouchableOpacity style={styles.logoutButton}>
          <Feather name="log-out" size={20} color="#FF3B30" />
          <Text style={styles.logoutText}>Sair da conta</Text>
        </TouchableOpacity>

        <Text style={styles.versionText}>Versão 1.0.0</Text>

      </ScrollView>
    </View>
  );
}
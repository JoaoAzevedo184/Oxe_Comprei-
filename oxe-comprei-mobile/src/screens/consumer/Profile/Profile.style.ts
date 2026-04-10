import { StyleSheet, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F8F9FA' 
  },
  scrollContent: { 
    paddingBottom: 120 
  },
  
  // Cabeçalho Laranja
  headerOrange: { 
    backgroundColor: '#FF6600', 
    paddingTop: 50, 
    paddingHorizontal: 20, 
    paddingBottom: 50, 
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30 
  },
  headerTopRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 25 
  },
  headerTitle: { 
    color: '#FFF', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  userInfoRow: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  avatar: { 
    width: 60, 
    height: 60, 
    borderRadius: 30, 
    borderWidth: 2, 
    borderColor: '#FFF' 
  },
  userDetails: { 
    marginLeft: 15 
  },
  userName: { 
    color: '#FFF', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
  userEmail: { 
    color: '#FFE0CC', 
    fontSize: 13, 
    marginTop: 2 
  },
  locationRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    marginTop: 5 
  },
  userLocation: { 
    color: '#FFF', 
    fontSize: 12, 
    marginLeft: 4 
  },

  // Card de Estatísticas
  statsCard: { 
    flexDirection: 'row', 
    backgroundColor: '#FFF', 
    marginHorizontal: 20, 
    borderRadius: 15, 
    paddingVertical: 15, 
    marginTop: -30, 
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4,
    justifyContent: 'space-evenly',
    alignItems: 'center'
  },
  statItem: { 
    alignItems: 'center', 
    flex: 1 
  },
  statNumber: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#333' 
  },
  statLabel: { 
    fontSize: 12, 
    color: '#999', 
    marginTop: 4 
  },
  statDivider: { 
    width: 1, 
    height: '70%', 
    backgroundColor: '#EEE' 
  },

  // Menus
  sectionContainer: { 
    marginTop: 25, 
    paddingHorizontal: 20 
  },
  sectionTitle: { 
    fontSize: 15, 
    fontWeight: 'bold', 
    color: '#333', 
    marginBottom: 15 
  },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    padding: 15, 
    borderRadius: 15, 
    marginBottom: 10, 
    elevation: 1, 
    shadowColor: '#000', 
    shadowOpacity: 0.05, 
    shadowRadius: 2 
  },
  menuIconBg: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    backgroundColor: '#FFF5E5', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginRight: 15 
  },
  menuTextContainer: { 
    flex: 1 
  },
  menuTitle: { 
    fontSize: 15, 
    fontWeight: '600', 
    color: '#333' 
  },
  menuSub: { 
    fontSize: 12, 
    color: '#999', 
    marginTop: 2 
  },

  // Sair da Conta
  logoutButton: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginHorizontal: 20, 
    marginTop: 30, 
    paddingVertical: 15, 
    borderRadius: 15, 
    borderWidth: 1, 
    borderColor: '#FF3B30', 
    backgroundColor: '#FFF' 
  },
  logoutText: { 
    color: '#FF3B30', 
    fontSize: 15, 
    fontWeight: 'bold', 
    marginLeft: 10 
  },
  versionText: { 
    textAlign: 'center', 
    color: '#CCC', 
    fontSize: 12, 
    marginTop: 20 
  },
});
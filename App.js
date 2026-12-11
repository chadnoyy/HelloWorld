import { StyleSheet, Text, View, Image, Pressable } from 'react-native';

export default function App() {
  return (
    // Layar utama untuk menengahkan kartu profil
    <View style={styles.layar}>

      {/* Kartu profil mahasiswa */}
      <View style={styles.kartu}>

        {/* Foto profil berbentuk lingkaran */}
        <Image
          source={require('./assets/prabowo.jpg')}
          style={styles.foto}
        />

        {/* Identitas mahasiswa */}
        <Text style={styles.nama}>RICHARD HADINATA CUNGKA</Text>
        <Text style={styles.nim}>NIM: 253303620003</Text>
        <Text style={styles.prodi}>Program Studi Sistem Informasi</Text>

        {/* Daftar skill dalam bentuk lencana */}
        <Text style={styles.judulSkill}>SKILL & MINAT</Text>

        <View style={styles.tagContainer}>
          <Text style={[styles.tag, styles.tagBiru]}>React Native</Text>
          <Text style={[styles.tag, styles.tagUngu]}>JavaScript</Text>
          <Text style={[styles.tag, styles.tagHijau]}>UI Design</Text>
        </View>

        {/* Motto pribadi */}
        <View style={styles.garis} />

        <Text style={styles.quote}>
          "No Money, No MeiMei."
        </Text>

        {/* Tombol bonus challenge */}
        <Pressable
          style={styles.tombol}
          onPress={() => {}}
        >
          <Text style={styles.teksTombol}>Hubungi Saya</Text>
        </Pressable>

      </View>
    </View>
  );
}

// Seluruh gaya komponen didefinisikan di sini
const styles = StyleSheet.create({
  layar: {
    flex: 1,
    backgroundColor: '#888285',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  kartu: {
    backgroundColor: '#d7becf',
    borderRadius: 24,
    padding: 26,
    alignItems: 'center',
    width: '100%',
    maxWidth: 380,
    elevation: 8,
    shadowColor: '#1E293B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },

  foto: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 4,
    borderColor: '#3B82F6',
    marginBottom: 18,
  },

  nama: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E3A5F',
    textAlign: 'center',
    marginBottom: 8,
  },

  nim: {
    fontSize: 14,
    color: '#475569',
    marginBottom: 5,
  },

  prodi: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 22,
  },

  judulSkill: {
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    color: '#334155',
    marginBottom: 12,
  },

  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
    marginBottom: 20,
  },

  tag: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 14,
    overflow: 'hidden',
  },

  tagBiru: {
    backgroundColor: '#2563EB',
  },

  tagUngu: {
    backgroundColor: '#7C3AED',
  },

  tagHijau: {
    backgroundColor: '#059669',
  },

  garis: {
    width: '70%',
    height: 1,
    backgroundColor: '#E2E8F0',
    marginBottom: 18,
  },

  quote: {
    fontSize: 13,
    color: '#64748B',
    fontStyle: 'italic',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 24,
  },

  tombol: {
    backgroundColor: '#2563EB',
    paddingVertical: 13,
    paddingHorizontal: 30,
    borderRadius: 14,
    alignItems: 'center',
    width: '100%',
    elevation: 4,
    shadowColor: '#2563EB',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },

  teksTombol: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },
});
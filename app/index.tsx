import UserCard from "@/components/UserCard";
import { ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <Text style={styles.badge}>Lista de Usuarios</Text>
          <Text style={styles.title}>Usuarios</Text>
          <Text style={styles.subtitle}>
            Gerencie a equipe e acompanhe o status de cada usuario em tempo
            real.
          </Text>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Equipe Ativa</Text>
        </View>

        <View style={styles.list}>
          <UserCard
            nome="Pelé"
            profissao="Jogador de futebol"
            statusInicial="Offline"
            avatar="https://cdn.jornalopcao.com.br/assets/2022/12/Pele.webp"
          />
          <UserCard
            nome="Neymar"
            profissao="Jogador de futebol"
            statusInicial="Online"
            avatar="data:image/jpeg;base64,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"
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 72,
    paddingBottom: 32,
  },
  hero: {
    backgroundColor: "#172033",
    borderRadius: 28,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#314158",
    shadowColor: "#020617",
    shadowOpacity: 0.25,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 5,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#22c55e",
    color: "#052e16",
    fontSize: 12,
    fontWeight: "700",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    marginBottom: 16,
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#f8fafc",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: "#cbd5e1",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#f8fafc",
  },
  sectionMeta: {
    fontSize: 14,
    color: "#94a3b8",
  },
  list: {
    gap: 16,
  },
});

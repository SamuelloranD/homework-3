import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type Status = "Online" | "Offline";

type Props = {
  nome: string;
  profissao: string;
  statusInicial?: Status;
  avatar?: string;
};

export default function UserCard({
  nome,
  profissao,
  statusInicial = "Offline",
  avatar,
}: Props) {
  const [status, setStatus] = useState<Status>(statusInicial);

  const isOnline = status === "Online";

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          {avatar ? (
            <Image source={{ uri: avatar }} style={styles.avatarImage} />
          ) : (
            <Text style={styles.avatarFallback}>
              {nome.slice(0, 1).toUpperCase()}
            </Text>
          )}
        </View>

        <View style={styles.info}>
          <Text style={styles.nome}>{nome}</Text>
          <Text style={styles.profissao}>{profissao}</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <View
          style={[
            styles.statusBadge,
            isOnline ? styles.onlineBadge : styles.offlineBadge,
          ]}
        >
          <View
            style={[
              styles.statusDot,
              isOnline ? styles.onlineDot : styles.offlineDot,
            ]}
          />
          <Text
            style={[
              styles.statusText,
              isOnline ? styles.onlineText : styles.offlineText,
            ]}
          >
            {isOnline ? "Online" : "Offline"}
          </Text>
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={() =>
            setStatus((prev) => (prev === "Online" ? "Offline" : "Online"))
          }
        >
          <Text style={styles.buttonText}>Alterar status</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fefefe",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#dbe4f0",
    shadowColor: "#020617",
    shadowOpacity: 0.12,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
    gap: 16,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    backgroundColor: "#dbeafe",
    marginRight: 14,
    overflow: "hidden",
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarFallback: {
    flex: 1,
    textAlign: "center",
    textAlignVertical: "center",
    fontSize: 20,
    fontWeight: "800",
    color: "#1d4ed8",
    paddingTop: 14,
  },
  info: {
    flex: 1,
    justifyContent: "center",
  },
  iconWrapper: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#eff6ff",
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 12,
  },
  nome: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 4,
  },
  profissao: {
    fontSize: 14,
    color: "#475569",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  onlineBadge: {
    backgroundColor: "#dcfce7",
  },
  offlineBadge: {
    backgroundColor: "#fee2e2",
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 999,
    marginRight: 8,
  },
  onlineDot: {
    backgroundColor: "#16a34a",
  },
  offlineDot: {
    backgroundColor: "#dc2626",
  },
  statusText: {
    fontSize: 13,
    fontWeight: "700",
  },
  onlineText: {
    color: "#166534",
  },
  offlineText: {
    color: "#991b1b",
  },
  button: {
    flex: 1,
    maxWidth: 150,
    backgroundColor: "#2563eb",
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: "#eff6ff",
    fontSize: 14,
    fontWeight: "700",
  },
});

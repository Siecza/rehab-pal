import { Avatar, Box, Group, Text } from "@mantine/core";
import SectionCard from "../../baseComponents/SectionCard/SectionCard";
import styles from "./ProfileHeaderCard.module.scss";

type ProfileHeaderCardProps = {
  fullName: string;
  subtitle: string;
};

const getInitials = (fullName: string) => {
  const parts = fullName.trim().split(" ").filter(Boolean).slice(0, 2);

  if (parts.length === 0) return "U";

  return parts.map((part) => part[0]?.toUpperCase() ?? "").join("");
};

export default function ProfileHeaderCard({
  fullName,
  subtitle,
}: ProfileHeaderCardProps) {
  const initials = getInitials(fullName);

  return (
    <SectionCard showHeader={false}>
      <Group align="center" gap="md" wrap="nowrap" className={styles.row}>
        <Avatar radius="xl" size={56} className={styles.avatar}>
          <Text className={styles.avatarText}>{initials}</Text>
        </Avatar>

        <Box className={styles.textContent}>
          <Text className={styles.name}>{fullName}</Text>
          <Text className={styles.subtitle}>{subtitle}</Text>
        </Box>
      </Group>
    </SectionCard>
  );
}

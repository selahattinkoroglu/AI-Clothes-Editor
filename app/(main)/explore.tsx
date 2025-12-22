import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  ActivityIndicator,
  ImageBackground,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useOutfits } from '@/hooks/useOutfits';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

interface OutfitCardProps {
  rating: number;
  userImage: string;
  userName: string;
  outfitName: string;
  likes: string;
  onCopyOutfit: () => void;
}

const OutfitCard: React.FC<OutfitCardProps> = ({
  rating,
  userImage,
  userName,
  outfitName,
  likes,
  onCopyOutfit,
}) => {
  return (
    <View style={styles.card}>
      {/* Rating Badge */}
      <View style={styles.ratingBadge}>
        <Ionicons name="star" size={14} color="#fff" />
        <Text style={styles.ratingText}>{rating}</Text>
      </View>

      {/* Image Placeholder */}
      <View style={styles.imageContainer}>
        <Ionicons name="image-outline" size={40} color="#000" />
      </View>

      {/* Action Icons */}
      <View style={styles.actionIcons}>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="heart-outline" size={20} color="#E91E63" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.iconButton}>
          <Ionicons name="bookmark-outline" size={20} color="#9C27B0" />
        </TouchableOpacity>
      </View>

      {/* User Info */}
      <View style={styles.userInfo}>
        <Image source={{ uri: userImage }} style={styles.userImage} />
        <Text style={styles.userName}>{userName}</Text>
      </View>

      {/* Outfit Name */}
      <Text style={styles.outfitName}>{outfitName}</Text>

      {/* Likes */}
      <View style={styles.likesContainer}>
        <Ionicons name="heart" size={14} color="#d82727ff" />
        <Text style={styles.likesText}>{likes}</Text>
      </View>

      {/* Copy Outfit Button */}
      <TouchableOpacity onPress={onCopyOutfit}>
        <LinearGradient
          colors={['#2bd759ff', '#095926ff']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.copyButton}
        >
          <Text style={styles.copyButtonText}>Copy Outfit</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
};

const ExploreScreen: React.FC = () => {
  const router = useRouter();
  const { outfits, loading, error } = useOutfits('explore');

  return (
    <ImageBackground
      source={require('@/assets/images/purple_background.jpg')}
      style={styles.container}
      resizeMode="cover"
    >
      {/* Placeholder: Search Bar */}
      {/* TODO: Add search functionality with filters for style, color, occasion */}

      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
          activeOpacity={0.7}
        >
          <Ionicons name="chevron-back" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerTextContainer}>
          <Text style={styles.title}>Explore</Text>
          <Text style={styles.subtitle}>Trending Beach Casual Styles</Text>
        </View>
      </View>

      {/* Placeholder: Category Filters */}
      {/* TODO: Add horizontal scrollable category chips (Casual, Formal, Sport, etc.) */}

      {/* Placeholder: Sort Options */}
      {/* TODO: Add sorting dropdown (Most Popular, Newest, Highest Rated) */}

      {/* Cards Grid */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#9B6FB9" />
            <Text style={styles.loadingText}>Loading outfits...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={48} color="#FF6B6B" />
            <Text style={styles.errorText}>Failed to load outfits</Text>
            <Text style={styles.errorSubtext}>{error.message}</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {outfits?.map((outfit) => (
              <OutfitCard
                key={outfit.id}
                rating={outfit.rating}
                userImage={outfit.userImage}
                userName={outfit.userName}
                outfitName={outfit.outfitName}
                likes={outfit.likes}
                onCopyOutfit={() => console.log('Copy outfit:', outfit.id)}
              />
            ))}
          </View>
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <BlurView intensity={100} tint="light" style={styles.bottomNav}>
        <View style={styles.navContent}>
          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push('/(main)/home')}
          >
            <View style={styles.navIconCircle}>
              <Ionicons name="home" size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.navText}>Home</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <View style={[styles.navIconCircle, styles.navIconCircleActive]}>
              <Ionicons name="search" size={22} color="#FFFFFF" />
            </View>
            <Text style={[styles.navText, styles.navTextActive]}>Explore</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push('/(main)/saved')}
          >
            <View style={styles.navIconCircle}>
              <Ionicons name="heart" size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.navText}>Saved</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push('/(main)/profile')}
          >
            <View style={styles.navIconCircle}>
              <Ionicons name="person" size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.navText}>Profile</Text>
          </TouchableOpacity>
        </View>
      </BlurView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    marginBottom: 24,
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(16, 16, 16, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  headerTextContainer: {
    flex: 1,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#6b6161ff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#4e4e4eff',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 110,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: cardWidth,
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  ratingBadge: {
    position: 'absolute',
    top: 16,
    left: 16,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFA726',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    zIndex: 1,
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 2,
  },
  imageContainer: {
    width: '100%',
    height: 140,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionIcons: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  iconButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  userImage: {
    width: 24,
    height: 24,
    borderRadius: 12,
    marginRight: 6,
  },
  userName: {
    fontSize: 12,
    color: '#666',
    fontWeight: '500',
  },
  outfitName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 6,
  },
  likesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  likesText: {
    fontSize: 12,
    color: '#E91E63',
    fontWeight: '600',
    marginLeft: 4,
  },
  copyButton: {
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: 'center',
  },
  copyButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#9B6FB9',
    fontWeight: '500',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 100,
    paddingHorizontal: 40,
  },
  errorText: {
    marginTop: 16,
    fontSize: 18,
    color: '#FF6B6B',
    fontWeight: '600',
    textAlign: 'center',
  },
  errorSubtext: {
    marginTop: 8,
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    overflow: 'hidden',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.4)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  navContent: {
    flexDirection: 'row',
    paddingVertical: 18,
    paddingBottom: 30,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  navIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  navIconCircleActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  navText: {
    fontSize: 11,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  navTextActive: {
    fontWeight: '700',
  },
});

export default ExploreScreen;
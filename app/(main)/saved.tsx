import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  ImageBackground,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';
import { useOutfits } from '@/hooks/useOutfits';
import { useFilters } from '@/hooks/useFilters';

const { width } = Dimensions.get('window');
const cardWidth = (width - 48) / 2;

interface SavedOutfitCardProps {
  rating: number;
  savedDaysAgo: string;
  userImage: string;
  userName: string;
  outfitName: string;
  likes: string;
  onTryOn: () => void;
  onShare: () => void;
  onDelete: () => void;
}

const SavedOutfitCard: React.FC<SavedOutfitCardProps> = ({
  rating,
  savedDaysAgo,
  userImage,
  userName,
  outfitName,
  likes,
  onTryOn,
  onShare,
  onDelete,
}) => {
  return (
    <View style={styles.card}>
      {/* Top Actions */}
      <View style={styles.topActions}>
        <View style={styles.ratingBadge}>
          <Ionicons name="star" size={14} color="#fff" />
          <Text style={styles.ratingText}>{rating}</Text>
        </View>
        <View style={styles.topRightActions}>
          <TouchableOpacity style={styles.actionButton} onPress={onShare}>
            <Ionicons name="share-social-outline" size={18} color="#682c90ff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
            <Ionicons name="trash-outline" size={18} color="#2a2a2aff" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Image Placeholder */}
      <View style={styles.imageContainer}>
        <Ionicons name="image-outline" size={40} color="#000000ff" />
      </View>

      {/* Saved Time Badge */}
      <View style={styles.timeBadge}>
        <Ionicons name="time-outline" size={12} color="#fff" />
        <Text style={styles.timeText}>{savedDaysAgo}</Text>
      </View>

      {/* User Info */}
      <View style={styles.userInfo}>
        <View style={styles.userAvatar}>
          <Image source={{ uri: userImage }} style={styles.userImage} />
        </View>
        <Text style={styles.userName}>{userName}</Text>
      </View>

      {/* Outfit Name */}
      <Text style={styles.outfitName}>{outfitName}</Text>

      {/* Likes */}
      <View style={styles.likesContainer}>
        <Ionicons name="heart" size={14} color="#ff0e0eff" />
        <Text style={styles.likesText}>{likes}</Text>
      </View>

      {/* Try On Button */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={onTryOn} style={styles.tryOnButtonWrapper}>
          <LinearGradient
            colors={['#008e39ff', '#1cb635ff']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.tryOnButton}
          >
            <Text style={styles.tryOnButtonText}>Try On</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity style={styles.shareIconButton} onPress={onShare}>
          <Ionicons name="share-social-outline" size={18} color="#682c90ff" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const MySavedScreen: React.FC = () => {
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState('all');

  // Fetch data from services
  const { outfits: savedOutfits, loading: outfitsLoading, error: outfitsError } = useOutfits('saved', selectedFilter);
  const { filters, loading: filtersLoading } = useFilters();

  return (
    <ImageBackground
      source={require('@/assets/images/purple_background.jpg')}
      style={styles.container}
      resizeMode="cover"
    >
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
          <Text style={styles.title}>My Saved</Text>
          <Text style={styles.subtitle}>
            {outfitsLoading ? '...' : `${savedOutfits?.length || 0} outfits saved`}
          </Text>
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={24} color="#440071ff" />
        </TouchableOpacity>
      </View>

      {/* Placeholder: Bulk Actions */}
      {/* TODO: Add select mode for bulk delete, share, organize into collections */}

      {/* Filters */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filtersContainer}
        contentContainerStyle={styles.filtersContent}
      >
        {filtersLoading ? (
          <ActivityIndicator size="small" color="#9B6FB9" style={{ marginLeft: 24 }} />
        ) : (
          filters?.map((filter) => (
            <TouchableOpacity
              key={filter.id}
              onPress={() => setSelectedFilter(filter.id)}
              activeOpacity={0.7}
              style={[
                styles.filterChip,
                selectedFilter === filter.id && styles.filterChipActive,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === filter.id && styles.filterTextActive,
                ]}
              >
                {filter.label} ({filter.count})
              </Text>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>

      {/* Placeholder: Sort & View Options */}
      {/* TODO: Add sorting (Date Saved, Most Liked, Rating) and view toggle (Grid/List) */}

      {/* Placeholder: Collections Section */}
      {/* TODO: Add ability to organize saved outfits into custom collections */}

      {/* Cards Grid */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {outfitsLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#9B6FB9" />
            <Text style={styles.loadingText}>Loading saved outfits...</Text>
          </View>
        ) : outfitsError ? (
          <View style={styles.errorContainer}>
            <Ionicons name="alert-circle-outline" size={48} color="#ff0000ff" />
            <Text style={styles.errorText}>Failed to load saved outfits</Text>
            <Text style={styles.errorSubtext}>{outfitsError.message}</Text>
          </View>
        ) : (
          <View style={styles.grid}>
            {savedOutfits?.map((outfit) => (
              <SavedOutfitCard
                key={outfit.id}
                rating={outfit.rating}
                savedDaysAgo={outfit.savedDaysAgo}
                userImage={outfit.userImage}
                userName={outfit.userName}
                outfitName={outfit.outfitName}
                likes={outfit.likes}
                onTryOn={() => console.log('Try on:', outfit.id)}
                onShare={() => console.log('Share:', outfit.id)}
                onDelete={() => console.log('Delete:', outfit.id)}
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

          <TouchableOpacity
            style={styles.navItem}
            onPress={() => router.push('/(main)/explore')}
          >
            <View style={styles.navIconCircle}>
              <Ionicons name="search" size={22} color="#FFFFFF" />
            </View>
            <Text style={styles.navText}>Explore</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.navItem}>
            <View style={[styles.navIconCircle, styles.navIconCircleActive]}>
              <Ionicons name="heart" size={22} color="#FFFFFF" />
            </View>
            <Text style={[styles.navText, styles.navTextActive]}>Saved</Text>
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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    paddingTop: 60,
    marginBottom: 20,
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
    marginHorizontal: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6b6161ff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#4e4e4eff',
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  filtersContainer: {
    marginBottom: 6,
    flexGrow: 0,
  },
  filtersContent: {
    paddingHorizontal: 18,
    gap: 8,
    alignItems: 'center',
    paddingRight: 24,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    minHeight: 44, 
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    marginRight: 10,
    borderWidth: 2,
    borderColor: '#E8E8E8',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  filterChipActive: {
    backgroundColor: '#9B6FB9',
    borderColor: '#9B6FB9',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 4,
  },
  filterText: {
    fontSize: 14,
    color: '#4A4A4A',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#FFFFFF',
    fontWeight: '700',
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
  topActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  ratingBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFA726',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  ratingText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 2,
  },
  topRightActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F5F0F8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFE8E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    width: '100%',
    height: 140,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#9CA3AF',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 12,
  },
  timeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '500',
    marginLeft: 4,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  userAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#439baeff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6,
  },
  userImage: {
    width: 24,
    height: 24,
    borderRadius: 12,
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
    color: '#d41717ff',
    fontWeight: '600',
    marginLeft: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  tryOnButtonWrapper: {
    flex: 1,
  },
  tryOnButton: {
    borderRadius: 20,
    paddingVertical: 10,
    alignItems: 'center',
  },
  tryOnButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  shareIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3E5F5',
    justifyContent: 'center',
    alignItems: 'center',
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
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  navTextActive: {
    fontWeight: '700',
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
});

export default MySavedScreen;

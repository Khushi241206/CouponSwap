import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Image,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import * as Animatable from 'react-native-animatable';
import { theme } from '../styles/theme';
import { globalStyles } from '../styles/globalStyles';

const { width } = Dimensions.get('window');

const DashboardScreen = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('Newest');

  // Mock data for best deals
  const bestDeals = [
    {
      id: 1,
      brand: 'Amazon',
      logo: '🛒',
      code: 'AMAZON30',
      discount: '30%',
      description: 'Get 30% off on orders above ₹999',
      expiry: '2 days left',
      color: '#FF6B6B',
    },
    {
      id: 2,
      brand: 'Myntra',
      logo: '👗',
      code: 'MYNTRA50',
      discount: '50%',
      description: 'Flat 50% off on fashion items',
      expiry: '5 days left',
      color: '#4ECDC4',
    },
    {
      id: 3,
      brand: 'Flipkart',
      logo: '📱',
      code: 'FLIPKART25',
      discount: '25%',
      description: '25% off on electronics',
      expiry: '1 day left',
      color: '#45B7D1',
    },
    {
      id: 4,
      brand: 'Nykaa',
      logo: '💄',
      code: 'NYKAA40',
      discount: '40%',
      description: 'Buy 1 Get 1 on beauty products',
      expiry: '3 days left',
      color: '#96CEB4',
    },
  ];

  const filterOptions = ['Newest', 'Highest Discount', 'Expiring Soon'];

  const handleCouponPress = (coupon) => {
    // Navigate to coupon details or action
    console.log('Coupon pressed:', coupon);
  };

  const handleQuickAction = (action) => {
    switch (action) {
      case 'swap':
        navigation.navigate('Swap');
        break;
      case 'sell':
        navigation.navigate('Sell');
        break;
      case 'wallet':
        navigation.navigate('Wallet');
        break;
      default:
        break;
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.welcomeText}>Welcome, Aarohi! 👋</Text>
            <Text style={styles.subtitleText}>Ready to save more today?</Text>
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Icon name="notifications" size={24} color={theme.colors.surface} />
            <View style={styles.notificationBadge}>
              <Text style={styles.badgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color={theme.colors.placeholder} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search for brand, coupon, or user"
            placeholderTextColor={theme.colors.placeholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <Animatable.View animation="fadeInUp" delay={200} style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => handleQuickAction('swap')}
            >
              <Icon name="swap-horiz" size={24} color={theme.colors.primary} />
              <Text style={styles.quickActionText}>Swap</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => handleQuickAction('sell')}
            >
              <Icon name="sell" size={24} color={theme.colors.primary} />
              <Text style={styles.quickActionText}>Sell</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={() => handleQuickAction('wallet')}
            >
              <Icon name="account-balance-wallet" size={24} color={theme.colors.primary} />
              <Text style={styles.quickActionText}>Wallet</Text>
            </TouchableOpacity>
          </View>
        </Animatable.View>

        {/* Filter Options */}
        <Animatable.View animation="fadeInUp" delay={300} style={styles.filterContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {filterOptions.map((filter, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.filterButton,
                  selectedFilter === filter && styles.activeFilterButton,
                ]}
                onPress={() => setSelectedFilter(filter)}
              >
                <Text
                  style={[
                    styles.filterButtonText,
                    selectedFilter === filter && styles.activeFilterButtonText,
                  ]}
                >
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animatable.View>

        {/* Best Deals Section */}
        <Animatable.View animation="fadeInUp" delay={400} style={styles.dealsContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>🔥 Best Deals Today</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Coupons')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {bestDeals.map((deal, index) => (
              <Animatable.View
                key={deal.id}
                animation="fadeInRight"
                delay={500 + index * 100}
                style={styles.dealCard}
              >
                <TouchableOpacity
                  style={[styles.dealCardContent, { borderLeftColor: deal.color }]}
                  onPress={() => handleCouponPress(deal)}
                >
                  <View style={styles.dealHeader}>
                    <Text style={styles.brandLogo}>{deal.logo}</Text>
                    <View style={styles.discountBadge}>
                      <Text style={styles.discountText}>{deal.discount}</Text>
                    </View>
                  </View>
                  
                  <Text style={styles.brandName}>{deal.brand}</Text>
                  <Text style={styles.couponCode}>{deal.code}</Text>
                  <Text style={styles.dealDescription} numberOfLines={2}>
                    {deal.description}
                  </Text>
                  
                  <View style={styles.dealFooter}>
                    <Text style={styles.expiryText}>{deal.expiry}</Text>
                    <TouchableOpacity style={styles.useButton}>
                      <Text style={styles.useButtonText}>Use Now</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              </Animatable.View>
            ))}
          </ScrollView>
        </Animatable.View>

        {/* Stats Section */}
        <Animatable.View animation="fadeInUp" delay={600} style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>Your Savings</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>₹2,450</Text>
              <Text style={styles.statLabel}>Total Saved</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>15</Text>
              <Text style={styles.statLabel}>Coupons Used</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>8</Text>
              <Text style={styles.statLabel}>Successful Swaps</Text>
            </View>
          </View>
        </Animatable.View>
      </ScrollView>

      {/* Floating Action Button */}
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => handleQuickAction('sell')}
      >
        <Icon name="add" size={24} color={theme.colors.surface} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    paddingTop: 50,
    paddingBottom: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.surface,
    fontFamily: 'Poppins-Bold',
  },
  subtitleText: {
    fontSize: 16,
    color: theme.colors.lightPink,
    fontFamily: 'Poppins-Regular',
    marginTop: 4,
  },
  notificationButton: {
    position: 'relative',
    padding: theme.spacing.sm,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: theme.colors.accent,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: theme.colors.surface,
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'Poppins-Bold',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 25,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginTop: theme.spacing.sm,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: theme.colors.text,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
  },
  quickActionsContainer: {
    marginTop: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
    marginBottom: theme.spacing.md,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickActionButton: {
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: theme.spacing.md,
    width: 80,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  quickActionText: {
    fontSize: 12,
    color: theme.colors.text,
    fontFamily: 'Poppins-Medium',
    marginTop: theme.spacing.xs,
  },
  filterContainer: {
    marginVertical: theme.spacing.md,
  },
  filterButton: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginRight: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.lightPink,
  },
  activeFilterButton: {
    backgroundColor: theme.colors.primary,
  },
  filterButtonText: {
    fontSize: 14,
    color: theme.colors.text,
    fontFamily: 'Poppins-Medium',
  },
  activeFilterButtonText: {
    color: theme.colors.surface,
  },
  dealsContainer: {
    marginVertical: theme.spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  seeAllText: {
    fontSize: 14,
    color: theme.colors.primary,
    fontFamily: 'Poppins-Medium',
  },
  dealCard: {
    width: width * 0.7,
    marginRight: theme.spacing.md,
  },
  dealCardContent: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: theme.spacing.md,
    borderLeftWidth: 4,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  dealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  brandLogo: {
    fontSize: 24,
  },
  discountBadge: {
    backgroundColor: theme.colors.accent,
    borderRadius: 12,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
  },
  discountText: {
    color: theme.colors.surface,
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'Poppins-Bold',
  },
  brandName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
    marginBottom: 4,
  },
  couponCode: {
    fontSize: 14,
    color: theme.colors.primary,
    fontFamily: 'Poppins-Medium',
    marginBottom: theme.spacing.sm,
  },
  dealDescription: {
    fontSize: 14,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    lineHeight: 18,
    marginBottom: theme.spacing.md,
  },
  dealFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  expiryText: {
    fontSize: 12,
    color: theme.colors.error,
    fontFamily: 'Poppins-Medium',
  },
  useButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 6,
  },
  useButtonText: {
    color: theme.colors.surface,
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
  },
  statsContainer: {
    marginVertical: theme.spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    flex: 1,
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: theme.spacing.md,
    alignItems: 'center',
    marginHorizontal: 4,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
    fontFamily: 'Poppins-Bold',
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    marginTop: 4,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
});

export default DashboardScreen;
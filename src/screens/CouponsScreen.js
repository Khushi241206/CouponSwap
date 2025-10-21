import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Dimensions,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import * as Animatable from 'react-native-animatable';
import { theme } from '../styles/theme';

const { width } = Dimensions.get('window');

const CouponsScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('Available');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock data for available coupons
  const availableCoupons = [
    {
      id: 1,
      brand: 'Amazon',
      logo: '🛒',
      code: 'AMAZON30',
      discount: '30%',
      description: 'Get 30% off on orders above ₹999',
      expiry: '2 days left',
      price: '₹50',
      color: '#FF6B6B',
      originalPrice: '₹200',
    },
    {
      id: 2,
      brand: 'Myntra',
      logo: '👗',
      code: 'MYNTRA50',
      discount: '50%',
      description: 'Flat 50% off on fashion items',
      expiry: '5 days left',
      price: '₹75',
      color: '#4ECDC4',
      originalPrice: '₹300',
    },
    {
      id: 3,
      brand: 'Flipkart',
      logo: '📱',
      code: 'FLIPKART25',
      discount: '25%',
      description: '25% off on electronics',
      expiry: '1 day left',
      price: '₹40',
      color: '#45B7D1',
      originalPrice: '₹150',
    },
    {
      id: 4,
      brand: 'Nykaa',
      logo: '💄',
      code: 'NYKAA40',
      discount: '40%',
      description: 'Buy 1 Get 1 on beauty products',
      expiry: '3 days left',
      price: '₹60',
      color: '#96CEB4',
      originalPrice: '₹250',
    },
    {
      id: 5,
      brand: 'Zomato',
      logo: '🍕',
      code: 'ZOMATO20',
      discount: '20%',
      description: '20% off on food delivery',
      expiry: '4 days left',
      price: '₹30',
      color: '#FFB74D',
      originalPrice: '₹100',
    },
  ];

  // Mock data for my coupons
  const myCoupons = [
    {
      id: 1,
      brand: 'Swiggy',
      logo: '🍔',
      code: 'SWIGGY15',
      discount: '15%',
      description: '15% off on food orders',
      expiry: '7 days left',
      status: 'Active',
      color: '#81C784',
    },
    {
      id: 2,
      brand: 'BookMyShow',
      logo: '🎬',
      code: 'BMS25',
      discount: '25%',
      description: '25% off on movie tickets',
      expiry: '3 days left',
      status: 'Used',
      color: '#FF8A65',
    },
  ];

  const handleCouponAction = (action, coupon) => {
    switch (action) {
      case 'swap':
        navigation.navigate('Swap', { coupon });
        break;
      case 'sell':
        navigation.navigate('Sell', { coupon });
        break;
      case 'use':
        // Handle use coupon
        console.log('Using coupon:', coupon);
        break;
      default:
        break;
    }
  };

  const renderCouponCard = (coupon, isMyCoupon = false) => (
    <Animatable.View
      key={coupon.id}
      animation="fadeInUp"
      style={styles.couponCard}
    >
      <View style={[styles.couponContent, { borderLeftColor: coupon.color }]}>
        <View style={styles.couponHeader}>
          <View style={styles.brandInfo}>
            <Text style={styles.brandLogo}>{coupon.logo}</Text>
            <View>
              <Text style={styles.brandName}>{coupon.brand}</Text>
              <Text style={styles.couponCode}>{coupon.code}</Text>
            </View>
          </View>
          <View style={styles.discountContainer}>
            <Text style={styles.discountText}>{coupon.discount}</Text>
            {!isMyCoupon && (
              <Text style={styles.priceText}>{coupon.price}</Text>
            )}
          </View>
        </View>

        <Text style={styles.couponDescription} numberOfLines={2}>
          {coupon.description}
        </Text>

        <View style={styles.couponFooter}>
          <View style={styles.expiryContainer}>
            <Icon name="schedule" size={16} color={theme.colors.error} />
            <Text style={styles.expiryText}>{coupon.expiry}</Text>
          </View>
          {isMyCoupon && (
            <View style={[
              styles.statusBadge,
              { backgroundColor: coupon.status === 'Active' ? theme.colors.success : theme.colors.placeholder }
            ]}>
              <Text style={styles.statusText}>{coupon.status}</Text>
            </View>
          )}
        </View>

        {!isMyCoupon && (
          <View style={styles.priceContainer}>
            <Text style={styles.originalPrice}>{coupon.originalPrice}</Text>
            <Text style={styles.savingsText}>Save ₹{parseInt(coupon.originalPrice) - parseInt(coupon.price)}</Text>
          </View>
        )}

        <View style={styles.actionButtons}>
          {isMyCoupon ? (
            <>
              <TouchableOpacity
                style={[styles.actionButton, styles.swapButton]}
                onPress={() => handleCouponAction('swap', coupon)}
              >
                <Icon name="swap-horiz" size={16} color={theme.colors.primary} />
                <Text style={styles.swapButtonText}>Swap</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.sellButton]}
                onPress={() => handleCouponAction('sell', coupon)}
              >
                <Icon name="sell" size={16} color={theme.colors.accent} />
                <Text style={styles.sellButtonText}>Sell</Text>
              </TouchableOpacity>
              {coupon.status === 'Active' && (
                <TouchableOpacity
                  style={[styles.actionButton, styles.useButton]}
                  onPress={() => handleCouponAction('use', coupon)}
                >
                  <Icon name="check" size={16} color={theme.colors.surface} />
                  <Text style={styles.useButtonText}>Use Now</Text>
                </TouchableOpacity>
              )}
            </>
          ) : (
            <>
              <TouchableOpacity
                style={[styles.actionButton, styles.buyButton]}
                onPress={() => handleCouponAction('buy', coupon)}
              >
                <Icon name="shopping-cart" size={16} color={theme.colors.surface} />
                <Text style={styles.buyButtonText}>Buy Now</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.actionButton, styles.swapButton]}
                onPress={() => handleCouponAction('swap', coupon)}
              >
                <Icon name="swap-horiz" size={16} color={theme.colors.primary} />
                <Text style={styles.swapButtonText}>Swap</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    </Animatable.View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Coupons</Text>
        <View style={styles.searchContainer}>
          <Icon name="search" size={20} color={theme.colors.placeholder} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search coupons..."
            placeholderTextColor={theme.colors.placeholder}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </LinearGradient>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Available' && styles.activeTab]}
          onPress={() => setActiveTab('Available')}
        >
          <Text style={[styles.tabText, activeTab === 'Available' && styles.activeTabText]}>
            Available Coupons
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'My Coupons' && styles.activeTab]}
          onPress={() => setActiveTab('My Coupons')}
        >
          <Text style={[styles.tabText, activeTab === 'My Coupons' && styles.activeTabText]}>
            My Coupons
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'Available' ? (
          <View>
            {availableCoupons.map((coupon, index) => (
              <Animatable.View
                key={coupon.id}
                animation="fadeInUp"
                delay={index * 100}
              >
                {renderCouponCard(coupon)}
              </Animatable.View>
            ))}
          </View>
        ) : (
          <View>
            {myCoupons.map((coupon, index) => (
              <Animatable.View
                key={coupon.id}
                animation="fadeInUp"
                delay={index * 100}
              >
                {renderCouponCard(coupon, true)}
              </Animatable.View>
            ))}
          </View>
        )}
      </ScrollView>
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
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.surface,
    fontFamily: 'Poppins-Bold',
    marginBottom: theme.spacing.md,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 25,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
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
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    marginHorizontal: theme.spacing.md,
    marginTop: theme.spacing.md,
    borderRadius: 12,
    padding: 4,
  },
  tab: {
    flex: 1,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: theme.colors.primary,
  },
  tabText: {
    fontSize: 14,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Medium',
  },
  activeTabText: {
    color: theme.colors.surface,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
  },
  couponCard: {
    marginBottom: theme.spacing.md,
  },
  couponContent: {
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
  couponHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  brandInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  brandLogo: {
    fontSize: 24,
    marginRight: theme.spacing.sm,
  },
  brandName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
  },
  couponCode: {
    fontSize: 14,
    color: theme.colors.primary,
    fontFamily: 'Poppins-Medium',
  },
  discountContainer: {
    alignItems: 'flex-end',
  },
  discountText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.primary,
    fontFamily: 'Poppins-Bold',
  },
  priceText: {
    fontSize: 14,
    color: theme.colors.text,
    fontFamily: 'Poppins-Medium',
  },
  couponDescription: {
    fontSize: 14,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    lineHeight: 18,
    marginBottom: theme.spacing.sm,
  },
  couponFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  expiryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  expiryText: {
    fontSize: 12,
    color: theme.colors.error,
    fontFamily: 'Poppins-Medium',
    marginLeft: 4,
  },
  statusBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: theme.colors.surface,
    fontFamily: 'Poppins-Medium',
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  originalPrice: {
    fontSize: 14,
    color: theme.colors.placeholder,
    textDecorationLine: 'line-through',
    fontFamily: 'Poppins-Regular',
  },
  savingsText: {
    fontSize: 14,
    color: theme.colors.success,
    fontFamily: 'Poppins-Medium',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 2,
    justifyContent: 'center',
  },
  buyButton: {
    backgroundColor: theme.colors.primary,
  },
  buyButtonText: {
    color: theme.colors.surface,
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 4,
  },
  swapButton: {
    backgroundColor: theme.colors.lightPink,
    borderWidth: 1,
    borderColor: theme.colors.primary,
  },
  swapButtonText: {
    color: theme.colors.primary,
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 4,
  },
  sellButton: {
    backgroundColor: theme.colors.lightPurple,
    borderWidth: 1,
    borderColor: theme.colors.accent,
  },
  sellButtonText: {
    color: theme.colors.accent,
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 4,
  },
  useButton: {
    backgroundColor: theme.colors.success,
  },
  useButtonText: {
    color: theme.colors.surface,
    fontSize: 12,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 4,
  },
});

export default CouponsScreen;
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  Alert,
  Modal,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import * as Animatable from 'react-native-animatable';
import { theme } from '../styles/theme';

const SellScreen = ({ navigation }) => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [sellData, setSellData] = useState({
    brand: '',
    discount: '',
    expiryDate: '',
    price: '',
    description: '',
  });

  const handleInputChange = (field, value) => {
    setSellData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSellCoupon = () => {
    if (!sellData.brand || !sellData.discount || !sellData.expiryDate || !sellData.price) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    setShowSuccessModal(true);
  };

  const handleConfirmSale = () => {
    setShowSuccessModal(false);
    Alert.alert('Success', 'Your coupon has been listed for sale!');
    // Reset form
    setSellData({
      brand: '',
      discount: '',
      expiryDate: '',
      price: '',
      description: '',
    });
  };

  const suggestedPrices = [
    { discount: '10-20%', price: '₹20-40' },
    { discount: '21-30%', price: '₹40-60' },
    { discount: '31-40%', price: '₹60-80' },
    { discount: '41-50%', price: '₹80-120' },
    { discount: '50%+', price: '₹120+' },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Sell Coupon</Text>
        <Text style={styles.headerSubtitle}>List your coupon for sale</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Animatable.View animation="fadeInUp" style={styles.formContainer}>
          <Text style={styles.formTitle}>Coupon Details</Text>
          <Text style={styles.formSubtitle}>Fill in the details of your coupon</Text>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Brand Name *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., Amazon, Myntra, Flipkart"
              value={sellData.brand}
              onChangeText={(value) => handleInputChange('brand', value)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Discount Percentage *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 30, 50, 25"
              value={sellData.discount}
              onChangeText={(value) => handleInputChange('discount', value)}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Expiry Date *</Text>
            <TextInput
              style={styles.input}
              placeholder="DD/MM/YYYY"
              value={sellData.expiryDate}
              onChangeText={(value) => handleInputChange('expiryDate', value)}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Selling Price (₹) *</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g., 50, 100, 150"
              value={sellData.price}
              onChangeText={(value) => handleInputChange('price', value)}
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Description (Optional)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Describe your coupon, terms and conditions..."
              value={sellData.description}
              onChangeText={(value) => handleInputChange('description', value)}
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Price Suggestions */}
          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>💡 Price Suggestions</Text>
            <Text style={styles.suggestionsSubtitle}>Based on discount percentage</Text>
            {suggestedPrices.map((suggestion, index) => (
              <View key={index} style={styles.suggestionItem}>
                <Text style={styles.suggestionDiscount}>{suggestion.discount}</Text>
                <Text style={styles.suggestionPrice}>{suggestion.price}</Text>
              </View>
            ))}
          </View>

          {/* Terms and Conditions */}
          <View style={styles.termsContainer}>
            <Text style={styles.termsTitle}>📋 Terms & Conditions</Text>
            <Text style={styles.termsText}>
              • You will receive payment only after the buyer confirms coupon usage{'\n'}
              • Coupon must be valid and unused{'\n'}
              • You are responsible for providing accurate coupon details{'\n'}
              • Platform fee of 5% will be deducted from your earnings{'\n'}
              • Refunds are not available for sold coupons
            </Text>
          </View>

          <TouchableOpacity style={styles.sellButton} onPress={handleSellCoupon}>
            <Text style={styles.sellButtonText}>List for Sale</Text>
          </TouchableOpacity>
        </Animatable.View>
      </ScrollView>

      {/* Success Modal */}
      <Modal
        visible={showSuccessModal}
        animationType="fade"
        transparent={true}
        onRequestClose={() => setShowSuccessModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Animatable.View animation="bounceIn" style={styles.successModal}>
            <View style={styles.successIcon}>
              <Icon name="check-circle" size={60} color={theme.colors.success} />
            </View>
            <Text style={styles.successTitle}>Coupon Listed Successfully!</Text>
            <Text style={styles.successSubtitle}>
              Your {sellData.brand} {sellData.discount}% off coupon has been listed for ₹{sellData.price}
            </Text>
            <Text style={styles.successInfo}>
              You'll receive a notification when someone is interested in buying your coupon.
            </Text>
            
            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowSuccessModal(false)}
              >
                <Text style={styles.cancelButtonText}>Close</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleConfirmSale}
              >
                <Text style={styles.confirmButtonText}>View My Listings</Text>
              </TouchableOpacity>
            </View>
          </Animatable.View>
        </View>
      </Modal>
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
  },
  headerSubtitle: {
    fontSize: 16,
    color: theme.colors.lightPink,
    fontFamily: 'Poppins-Regular',
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
  },
  formContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  formTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
    marginBottom: 4,
  },
  formSubtitle: {
    fontSize: 14,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    marginBottom: theme.spacing.lg,
  },
  inputGroup: {
    marginBottom: theme.spacing.md,
  },
  label: {
    fontSize: 14,
    color: theme.colors.text,
    fontFamily: 'Poppins-Medium',
    marginBottom: theme.spacing.xs,
  },
  input: {
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.lightPink,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: theme.colors.text,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  suggestionsContainer: {
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  suggestionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
    marginBottom: 4,
  },
  suggestionsSubtitle: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    marginBottom: theme.spacing.sm,
  },
  suggestionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.xs,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightPink,
  },
  suggestionDiscount: {
    fontSize: 14,
    color: theme.colors.text,
    fontFamily: 'Poppins-Medium',
  },
  suggestionPrice: {
    fontSize: 14,
    color: theme.colors.primary,
    fontFamily: 'Poppins-Bold',
  },
  termsContainer: {
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  termsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
    marginBottom: theme.spacing.sm,
  },
  termsText: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    lineHeight: 18,
  },
  sellButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  sellButtonText: {
    color: theme.colors.surface,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.lg,
  },
  successModal: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: theme.spacing.xl,
    alignItems: 'center',
    width: '100%',
    maxWidth: 350,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  successIcon: {
    marginBottom: theme.spacing.md,
  },
  successTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  successSubtitle: {
    fontSize: 16,
    color: theme.colors.primary,
    fontFamily: 'Poppins-Medium',
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  successInfo: {
    fontSize: 14,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: theme.spacing.lg,
  },
  modalActions: {
    flexDirection: 'row',
    width: '100%',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  cancelButtonText: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: theme.spacing.sm,
    alignItems: 'center',
    marginLeft: theme.spacing.sm,
  },
  confirmButtonText: {
    color: theme.colors.surface,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
  },
});

export default SellScreen;
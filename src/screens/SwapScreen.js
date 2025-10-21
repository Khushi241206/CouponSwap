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

const SwapScreen = ({ navigation }) => {
  const [activeTab, setActiveTab] = useState('Upload');
  const [showChatModal, setShowChatModal] = useState(false);
  const [selectedSwap, setSelectedSwap] = useState(null);

  // Form data for uploading coupon
  const [uploadData, setUploadData] = useState({
    brand: '',
    discount: '',
    expiryDate: '',
    code: '',
    description: '',
  });

  // Mock data for suggested swaps
  const suggestedSwaps = [
    {
      id: 1,
      user: {
        name: 'Priya Sharma',
        avatar: '👩',
        rating: 4.8,
      },
      coupon: {
        brand: 'Myntra',
        logo: '👗',
        discount: '40%',
        description: '40% off on fashion items',
        expiry: '5 days left',
      },
      wants: 'Amazon 30% off coupon',
      matchPercentage: 95,
    },
    {
      id: 2,
      user: {
        name: 'Rahul Kumar',
        avatar: '👨',
        rating: 4.6,
      },
      coupon: {
        brand: 'Flipkart',
        logo: '📱',
        discount: '25%',
        description: '25% off on electronics',
        expiry: '3 days left',
      },
      wants: 'Amazon 30% off coupon',
      matchPercentage: 88,
    },
    {
      id: 3,
      user: {
        name: 'Sneha Patel',
        avatar: '👩',
        rating: 4.9,
      },
      coupon: {
        brand: 'Nykaa',
        logo: '💄',
        discount: '35%',
        description: '35% off on beauty products',
        expiry: '7 days left',
      },
      wants: 'Amazon 30% off coupon',
      matchPercentage: 92,
    },
  ];

  const handleInputChange = (field, value) => {
    setUploadData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleUploadCoupon = () => {
    if (!uploadData.brand || !uploadData.discount || !uploadData.expiryDate || !uploadData.code) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }
    Alert.alert('Success', 'Your coupon has been uploaded for swapping!');
    setActiveTab('Suggestions');
  };

  const handleStartChat = (swap) => {
    setSelectedSwap(swap);
    setShowChatModal(true);
  };

  const handleConfirmSwap = () => {
    Alert.alert('Swap Confirmed', 'Your swap has been confirmed! You will receive a notification when the other user confirms.');
    setShowChatModal(false);
  };

  const renderUploadForm = () => (
    <Animatable.View animation="fadeInUp" style={styles.formContainer}>
      <Text style={styles.formTitle}>Upload Your Coupon</Text>
      <Text style={styles.formSubtitle}>Share your unused coupon for swapping</Text>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Brand Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., Amazon, Myntra, Flipkart"
          value={uploadData.brand}
          onChangeText={(value) => handleInputChange('brand', value)}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Discount Percentage *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., 30, 50, 25"
          value={uploadData.discount}
          onChangeText={(value) => handleInputChange('discount', value)}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Expiry Date *</Text>
        <TextInput
          style={styles.input}
          placeholder="DD/MM/YYYY"
          value={uploadData.expiryDate}
          onChangeText={(value) => handleInputChange('expiryDate', value)}
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Coupon Code *</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g., AMAZON30, MYNTRA50"
          value={uploadData.code}
          onChangeText={(value) => handleInputChange('code', value)}
          autoCapitalize="characters"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Description (Optional)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Describe your coupon..."
          value={uploadData.description}
          onChangeText={(value) => handleInputChange('description', value)}
          multiline
          numberOfLines={3}
        />
      </View>

      <TouchableOpacity style={styles.uploadButton} onPress={handleUploadCoupon}>
        <Text style={styles.uploadButtonText}>Upload for Swapping</Text>
      </TouchableOpacity>
    </Animatable.View>
  );

  const renderSuggestedSwaps = () => (
    <View style={styles.suggestionsContainer}>
      <Text style={styles.sectionTitle}>Suggested Swaps</Text>
      <Text style={styles.sectionSubtitle}>Users looking for similar value coupons</Text>

      {suggestedSwaps.map((swap, index) => (
        <Animatable.View
          key={swap.id}
          animation="fadeInUp"
          delay={index * 100}
          style={styles.swapCard}
        >
          <View style={styles.swapHeader}>
            <View style={styles.userInfo}>
              <Text style={styles.userAvatar}>{swap.user.avatar}</Text>
              <View>
                <Text style={styles.userName}>{swap.user.name}</Text>
                <View style={styles.ratingContainer}>
                  <Icon name="star" size={14} color={theme.colors.warning} />
                  <Text style={styles.ratingText}>{swap.user.rating}</Text>
                </View>
              </View>
            </View>
            <View style={styles.matchBadge}>
              <Text style={styles.matchText}>{swap.matchPercentage}% Match</Text>
            </View>
          </View>

          <View style={styles.swapContent}>
            <View style={styles.couponInfo}>
              <Text style={styles.couponLogo}>{swap.coupon.logo}</Text>
              <View>
                <Text style={styles.couponBrand}>{swap.coupon.brand}</Text>
                <Text style={styles.couponDiscount}>{swap.coupon.discount}</Text>
                <Text style={styles.couponDescription}>{swap.coupon.description}</Text>
                <Text style={styles.couponExpiry}>{swap.coupon.expiry}</Text>
              </View>
            </View>

            <View style={styles.wantsContainer}>
              <Text style={styles.wantsLabel}>Wants:</Text>
              <Text style={styles.wantsText}>{swap.wants}</Text>
            </View>
          </View>

          <View style={styles.swapActions}>
            <TouchableOpacity
              style={styles.chatButton}
              onPress={() => handleStartChat(swap)}
            >
              <Icon name="chat" size={16} color={theme.colors.primary} />
              <Text style={styles.chatButtonText}>Start Chat</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.swapNowButton}
              onPress={() => handleConfirmSwap()}
            >
              <Icon name="swap-horiz" size={16} color={theme.colors.surface} />
              <Text style={styles.swapNowButtonText}>Swap Now</Text>
            </TouchableOpacity>
          </View>
        </Animatable.View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Swap Coupons</Text>
        <Text style={styles.headerSubtitle}>Exchange your unused coupons</Text>
      </LinearGradient>

      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Upload' && styles.activeTab]}
          onPress={() => setActiveTab('Upload')}
        >
          <Icon name="upload" size={20} color={activeTab === 'Upload' ? theme.colors.surface : theme.colors.placeholder} />
          <Text style={[styles.tabText, activeTab === 'Upload' && styles.activeTabText]}>
            Upload
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'Suggestions' && styles.activeTab]}
          onPress={() => setActiveTab('Suggestions')}
        >
          <Icon name="swap-horiz" size={20} color={activeTab === 'Suggestions' ? theme.colors.surface : theme.colors.placeholder} />
          <Text style={[styles.tabText, activeTab === 'Suggestions' && styles.activeTabText]}>
            Suggestions
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'Upload' ? renderUploadForm() : renderSuggestedSwaps()}
      </ScrollView>

      {/* Chat Modal */}
      <Modal
        visible={showChatModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowChatModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.chatModal}>
            <View style={styles.chatHeader}>
              <Text style={styles.chatTitle}>Chat with {selectedSwap?.user.name}</Text>
              <TouchableOpacity onPress={() => setShowChatModal(false)}>
                <Icon name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.chatContent}>
              <View style={styles.chatMessage}>
                <Text style={styles.messageText}>
                  Hi! I'm interested in swapping my {selectedSwap?.coupon.brand} {selectedSwap?.coupon.discount} coupon for your Amazon 30% off coupon. 
                  My coupon expires in {selectedSwap?.coupon.expiry}. Would you like to proceed?
                </Text>
                <Text style={styles.messageTime}>2:30 PM</Text>
              </View>
            </ScrollView>

            <View style={styles.chatInput}>
              <TextInput
                style={styles.messageInput}
                placeholder="Type your message..."
                placeholderTextColor={theme.colors.placeholder}
              />
              <TouchableOpacity style={styles.sendButton}>
                <Icon name="send" size={20} color={theme.colors.surface} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.confirmSwapButton} onPress={handleConfirmSwap}>
              <Text style={styles.confirmSwapButtonText}>Confirm Swap</Text>
            </TouchableOpacity>
          </View>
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: theme.colors.primary,
  },
  tabText: {
    fontSize: 14,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Medium',
    marginLeft: 4,
  },
  activeTabText: {
    color: theme.colors.surface,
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
    height: 80,
    textAlignVertical: 'top',
  },
  uploadButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
    marginTop: theme.spacing.md,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  uploadButtonText: {
    color: theme.colors.surface,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
  },
  suggestionsContainer: {
    paddingBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    marginBottom: theme.spacing.lg,
  },
  swapCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  swapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userAvatar: {
    fontSize: 24,
    marginRight: theme.spacing.sm,
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  ratingText: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    marginLeft: 4,
  },
  matchBadge: {
    backgroundColor: theme.colors.success,
    borderRadius: 12,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
  },
  matchText: {
    color: theme.colors.surface,
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'Poppins-Bold',
  },
  swapContent: {
    marginBottom: theme.spacing.md,
  },
  couponInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  couponLogo: {
    fontSize: 20,
    marginRight: theme.spacing.sm,
  },
  couponBrand: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
  },
  couponDiscount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.primary,
    fontFamily: 'Poppins-Bold',
  },
  couponDescription: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
  },
  couponExpiry: {
    fontSize: 12,
    color: theme.colors.error,
    fontFamily: 'Poppins-Medium',
  },
  wantsContainer: {
    backgroundColor: theme.colors.background,
    borderRadius: 8,
    padding: theme.spacing.sm,
  },
  wantsLabel: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Medium',
    marginBottom: 2,
  },
  wantsText: {
    fontSize: 14,
    color: theme.colors.text,
    fontFamily: 'Poppins-Regular',
  },
  swapActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  chatButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.lightPink,
    borderRadius: 8,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    flex: 1,
    marginRight: theme.spacing.sm,
    justifyContent: 'center',
  },
  chatButtonText: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 4,
  },
  swapNowButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    borderRadius: 8,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    flex: 1,
    justifyContent: 'center',
  },
  swapNowButtonText: {
    color: theme.colors.surface,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  chatModal: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    paddingTop: theme.spacing.md,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.lightPink,
  },
  chatTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
  },
  chatContent: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  chatMessage: {
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  messageText: {
    fontSize: 14,
    color: theme.colors.text,
    fontFamily: 'Poppins-Regular',
    lineHeight: 20,
  },
  messageTime: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    marginTop: 4,
    textAlign: 'right',
  },
  chatInput: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: theme.colors.lightPink,
  },
  messageInput: {
    flex: 1,
    backgroundColor: theme.colors.background,
    borderRadius: 20,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginRight: theme.spacing.sm,
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: theme.colors.text,
  },
  sendButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmSwapButton: {
    backgroundColor: theme.colors.success,
    marginHorizontal: theme.spacing.md,
    marginVertical: theme.spacing.md,
    borderRadius: 12,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  confirmSwapButtonText: {
    color: theme.colors.surface,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
  },
});

export default SwapScreen;
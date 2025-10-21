import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Switch,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import * as Animatable from 'react-native-animatable';
import { theme } from '../styles/theme';

const ProfileScreen = ({ navigation }) => {
  const [showEditModal, setShowEditModal] = useState(false);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('My Coupons');

  const [editData, setEditData] = useState({
    name: 'Aarohi Mehta',
    email: 'aarohi.mehta@email.com',
    username: '@aarohi_m',
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  // Mock data for user's coupons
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

  // Mock data for transactions
  const transactions = [
    {
      id: 1,
      type: 'sold',
      amount: 150,
      description: 'Amazon 30% off coupon',
      date: '2024-01-15',
      status: 'completed',
    },
    {
      id: 2,
      type: 'bought',
      amount: 75,
      description: 'Myntra 50% off coupon',
      date: '2024-01-14',
      status: 'completed',
    },
  ];

  const handleEditProfile = () => {
    Alert.alert('Success', 'Profile updated successfully!');
    setShowEditModal(false);
  };

  const handleChangePassword = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      Alert.alert('Error', 'New passwords do not match');
      return;
    }
    Alert.alert('Success', 'Password changed successfully!');
    setShowChangePasswordModal(false);
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    });
  };

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: () => navigation.replace('Login') },
      ]
    );
  };

  const handleInputChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const handlePasswordChange = (field, value) => {
    setPasswordData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const renderCouponCard = (coupon) => (
    <View key={coupon.id} style={styles.couponCard}>
      <View style={[styles.couponContent, { borderLeftColor: coupon.color }]}>
        <View style={styles.couponHeader}>
          <Text style={styles.brandLogo}>{coupon.logo}</Text>
          <View>
            <Text style={styles.brandName}>{coupon.brand}</Text>
            <Text style={styles.couponCode}>{coupon.code}</Text>
          </View>
          <View style={styles.discountContainer}>
            <Text style={styles.discountText}>{coupon.discount}</Text>
            <View style={[
              styles.statusBadge,
              { backgroundColor: coupon.status === 'Active' ? theme.colors.success : theme.colors.placeholder }
            ]}>
              <Text style={styles.statusText}>{coupon.status}</Text>
            </View>
          </View>
        </View>
        <Text style={styles.couponDescription}>{coupon.description}</Text>
        <Text style={styles.couponExpiry}>{coupon.expiry}</Text>
      </View>
    </View>
  );

  const renderTransactionItem = (transaction) => (
    <View key={transaction.id} style={styles.transactionItem}>
      <View style={styles.transactionIcon}>
        <Icon
          name={transaction.type === 'sold' ? 'arrow-downward' : 'arrow-upward'}
          size={20}
          color={transaction.type === 'sold' ? theme.colors.success : theme.colors.error}
        />
      </View>
      <View style={styles.transactionDetails}>
        <Text style={styles.transactionDescription}>{transaction.description}</Text>
        <Text style={styles.transactionDate}>{transaction.date}</Text>
      </View>
      <View style={styles.transactionAmount}>
        <Text
          style={[
            styles.amountText,
            {
              color: transaction.type === 'sold' ? theme.colors.success : theme.colors.error,
            },
          ]}
        >
          {transaction.type === 'sold' ? '+' : '-'}₹{transaction.amount}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <Text style={styles.headerTitle}>Profile</Text>
        <Text style={styles.headerSubtitle}>Manage your account</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Card */}
        <Animatable.View animation="fadeInUp" style={styles.profileCard}>
          <View style={styles.profileInfo}>
            <View style={styles.avatarContainer}>
              <Text style={styles.avatarText}>AM</Text>
            </View>
            <View style={styles.profileDetails}>
              <Text style={styles.profileName}>{editData.name}</Text>
              <Text style={styles.profileUsername}>{editData.username}</Text>
              <Text style={styles.profileEmail}>{editData.email}</Text>
            </View>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => setShowEditModal(true)}
            >
              <Icon name="edit" size={20} color={theme.colors.primary} />
            </TouchableOpacity>
          </View>
        </Animatable.View>

        {/* Tabs */}
        <Animatable.View animation="fadeInUp" delay={200} style={styles.tabContainer}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'My Coupons' && styles.activeTab]}
            onPress={() => setActiveTab('My Coupons')}
          >
            <Text style={[styles.tabText, activeTab === 'My Coupons' && styles.activeTabText]}>
              My Coupons
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'Transactions' && styles.activeTab]}
            onPress={() => setActiveTab('Transactions')}
          >
            <Text style={[styles.tabText, activeTab === 'Transactions' && styles.activeTabText]}>
              Transactions
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'Settings' && styles.activeTab]}
            onPress={() => setActiveTab('Settings')}
          >
            <Text style={[styles.tabText, activeTab === 'Settings' && styles.activeTabText]}>
              Settings
            </Text>
          </TouchableOpacity>
        </Animatable.View>

        {/* Tab Content */}
        {activeTab === 'My Coupons' && (
          <Animatable.View animation="fadeInUp" delay={300} style={styles.tabContent}>
            {myCoupons.map(coupon => renderCouponCard(coupon))}
          </Animatable.View>
        )}

        {activeTab === 'Transactions' && (
          <Animatable.View animation="fadeInUp" delay={300} style={styles.tabContent}>
            {transactions.map(transaction => renderTransactionItem(transaction))}
          </Animatable.View>
        )}

        {activeTab === 'Settings' && (
          <Animatable.View animation="fadeInUp" delay={300} style={styles.settingsContent}>
            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="edit" size={24} color={theme.colors.primary} />
                <Text style={styles.settingTitle}>Edit Profile</Text>
              </View>
              <TouchableOpacity onPress={() => setShowEditModal(true)}>
                <Icon name="chevron-right" size={24} color={theme.colors.placeholder} />
              </TouchableOpacity>
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="lock" size={24} color={theme.colors.primary} />
                <Text style={styles.settingTitle}>Change Password</Text>
              </View>
              <TouchableOpacity onPress={() => setShowChangePasswordModal(true)}>
                <Icon name="chevron-right" size={24} color={theme.colors.placeholder} />
              </TouchableOpacity>
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="dark-mode" size={24} color={theme.colors.primary} />
                <Text style={styles.settingTitle}>Dark Mode</Text>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={setIsDarkMode}
                trackColor={{ false: theme.colors.background, true: theme.colors.primary }}
                thumbColor={isDarkMode ? theme.colors.surface : theme.colors.placeholder}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="notifications" size={24} color={theme.colors.primary} />
                <Text style={styles.settingTitle}>Notifications</Text>
              </View>
              <TouchableOpacity>
                <Icon name="chevron-right" size={24} color={theme.colors.placeholder} />
              </TouchableOpacity>
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="help" size={24} color={theme.colors.primary} />
                <Text style={styles.settingTitle}>Help & Support</Text>
              </View>
              <TouchableOpacity>
                <Icon name="chevron-right" size={24} color={theme.colors.placeholder} />
              </TouchableOpacity>
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingInfo}>
                <Icon name="info" size={24} color={theme.colors.primary} />
                <Text style={styles.settingTitle}>About</Text>
              </View>
              <TouchableOpacity>
                <Icon name="chevron-right" size={24} color={theme.colors.placeholder} />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
              <Icon name="logout" size={24} color={theme.colors.error} />
              <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>
          </Animatable.View>
        )}
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={showEditModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowEditModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Edit Profile</Text>
              <TouchableOpacity onPress={() => setShowEditModal(false)}>
                <Icon name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.modalContent}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                  style={styles.input}
                  value={editData.name}
                  onChangeText={(value) => handleInputChange('name', value)}
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Username</Text>
                <TextInput
                  style={styles.input}
                  value={editData.username}
                  onChangeText={(value) => handleInputChange('username', value)}
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <TextInput
                  style={styles.input}
                  value={editData.email}
                  onChangeText={(value) => handleInputChange('email', value)}
                  keyboardType="email-address"
                />
              </View>
            </View>

            <TouchableOpacity style={styles.modalButton} onPress={handleEditProfile}>
              <Text style={styles.modalButtonText}>Save Changes</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        visible={showChangePasswordModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowChangePasswordModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Change Password</Text>
              <TouchableOpacity onPress={() => setShowChangePasswordModal(false)}>
                <Icon name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.modalContent}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Current Password</Text>
                <TextInput
                  style={styles.input}
                  value={passwordData.currentPassword}
                  onChangeText={(value) => handlePasswordChange('currentPassword', value)}
                  secureTextEntry
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>New Password</Text>
                <TextInput
                  style={styles.input}
                  value={passwordData.newPassword}
                  onChangeText={(value) => handlePasswordChange('newPassword', value)}
                  secureTextEntry
                />
              </View>
              
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Confirm New Password</Text>
                <TextInput
                  style={styles.input}
                  value={passwordData.confirmPassword}
                  onChangeText={(value) => handlePasswordChange('confirmPassword', value)}
                  secureTextEntry
                />
              </View>
            </View>

            <TouchableOpacity style={styles.modalButton} onPress={handleChangePassword}>
              <Text style={styles.modalButtonText}>Change Password</Text>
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
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
  },
  profileCard: {
    backgroundColor: theme.colors.surface,
    borderRadius: 20,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.surface,
    fontFamily: 'Poppins-Bold',
  },
  profileDetails: {
    flex: 1,
  },
  profileName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
  },
  profileUsername: {
    fontSize: 14,
    color: theme.colors.primary,
    fontFamily: 'Poppins-Medium',
    marginVertical: 2,
  },
  profileEmail: {
    fontSize: 14,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
  },
  editButton: {
    backgroundColor: theme.colors.lightPink,
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: 4,
    marginBottom: theme.spacing.md,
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
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Medium',
  },
  activeTabText: {
    color: theme.colors.surface,
  },
  tabContent: {
    marginBottom: theme.spacing.lg,
  },
  couponCard: {
    marginBottom: theme.spacing.sm,
  },
  couponContent: {
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: theme.spacing.md,
    borderLeftWidth: 4,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  couponHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  brandLogo: {
    fontSize: 20,
    marginRight: theme.spacing.sm,
  },
  brandName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
  },
  couponCode: {
    fontSize: 12,
    color: theme.colors.primary,
    fontFamily: 'Poppins-Medium',
  },
  discountContainer: {
    marginLeft: 'auto',
    alignItems: 'flex-end',
  },
  discountText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.primary,
    fontFamily: 'Poppins-Bold',
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    marginTop: 2,
  },
  statusText: {
    fontSize: 10,
    color: theme.colors.surface,
    fontFamily: 'Poppins-Medium',
  },
  couponDescription: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    marginBottom: theme.spacing.xs,
  },
  couponExpiry: {
    fontSize: 12,
    color: theme.colors.error,
    fontFamily: 'Poppins-Medium',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 14,
    color: theme.colors.text,
    fontFamily: 'Poppins-Medium',
    marginBottom: 2,
  },
  transactionDate: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
  },
  transactionAmount: {
    alignItems: 'flex-end',
  },
  amountText: {
    fontSize: 16,
    fontWeight: 'bold',
    fontFamily: 'Poppins-Bold',
  },
  settingsContent: {
    marginBottom: theme.spacing.lg,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    color: theme.colors.text,
    fontFamily: 'Poppins-Medium',
    marginLeft: theme.spacing.md,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    padding: theme.spacing.md,
    marginTop: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.error,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  logoutText: {
    fontSize: 16,
    color: theme.colors.error,
    fontFamily: 'Poppins-Medium',
    marginLeft: theme.spacing.sm,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: theme.colors.surface,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    paddingBottom: theme.spacing.xl,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
  },
  modalContent: {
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
  modalButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  modalButtonText: {
    color: theme.colors.surface,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
  },
});

export default ProfileScreen;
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

const WalletScreen = ({ navigation }) => {
  const [showAddMoneyModal, setShowAddMoneyModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [addMoneyAmount, setAddMoneyAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');

  const walletBalance = 2450;
  const rewardPoints = 1250;
  const dailyLoginBonus = 10;

  // Mock transaction data
  const transactions = [
    {
      id: 1,
      type: 'credit',
      amount: 150,
      description: 'Coupon sold - Amazon 30% off',
      date: '2024-01-15',
      time: '2:30 PM',
      status: 'completed',
    },
    {
      id: 2,
      type: 'debit',
      amount: 75,
      description: 'Coupon purchased - Myntra 50% off',
      date: '2024-01-14',
      time: '11:45 AM',
      status: 'completed',
    },
    {
      id: 3,
      type: 'credit',
      amount: 200,
      description: 'Coupon sold - Flipkart 25% off',
      date: '2024-01-13',
      time: '4:20 PM',
      status: 'completed',
    },
    {
      id: 4,
      type: 'credit',
      amount: 50,
      description: 'Daily login bonus',
      date: '2024-01-12',
      time: '9:00 AM',
      status: 'completed',
    },
    {
      id: 5,
      type: 'debit',
      amount: 100,
      description: 'Coupon purchased - Nykaa 40% off',
      date: '2024-01-11',
      time: '3:15 PM',
      status: 'completed',
    },
  ];

  const handleAddMoney = () => {
    if (!addMoneyAmount || parseFloat(addMoneyAmount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }
    Alert.alert('Success', `₹${addMoneyAmount} added to your wallet!`);
    setAddMoneyAmount('');
    setShowAddMoneyModal(false);
  };

  const handleWithdraw = () => {
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      Alert.alert('Error', 'Please enter a valid amount');
      return;
    }
    if (parseFloat(withdrawAmount) > walletBalance) {
      Alert.alert('Error', 'Insufficient balance');
      return;
    }
    Alert.alert('Success', `₹${withdrawAmount} withdrawal request submitted!`);
    setWithdrawAmount('');
    setShowWithdrawModal(false);
  };

  const handleDailyBonus = () => {
    Alert.alert('Daily Bonus', `You earned ${dailyLoginBonus} reward points!`);
  };

  const renderTransactionItem = (transaction, index) => (
    <Animatable.View
      key={transaction.id}
      animation="fadeInUp"
      delay={index * 100}
      style={styles.transactionItem}
    >
      <View style={styles.transactionIcon}>
        <Icon
          name={transaction.type === 'credit' ? 'arrow-downward' : 'arrow-upward'}
          size={20}
          color={transaction.type === 'credit' ? theme.colors.success : theme.colors.error}
        />
      </View>
      <View style={styles.transactionDetails}>
        <Text style={styles.transactionDescription}>{transaction.description}</Text>
        <Text style={styles.transactionDate}>
          {transaction.date} • {transaction.time}
        </Text>
      </View>
      <View style={styles.transactionAmount}>
        <Text
          style={[
            styles.amountText,
            {
              color: transaction.type === 'credit' ? theme.colors.success : theme.colors.error,
            },
          ]}
        >
          {transaction.type === 'credit' ? '+' : '-'}₹{transaction.amount}
        </Text>
        <View style={[
          styles.statusBadge,
          { backgroundColor: theme.colors.success }
        ]}>
          <Text style={styles.statusText}>{transaction.status}</Text>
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
        <Text style={styles.headerTitle}>Wallet & Rewards</Text>
        <Text style={styles.headerSubtitle}>Manage your money and rewards</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Balance Card */}
        <Animatable.View animation="fadeInUp" style={styles.balanceCard}>
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.accent]}
            style={styles.balanceGradient}
          >
            <View style={styles.balanceHeader}>
              <Text style={styles.balanceLabel}>Wallet Balance</Text>
              <Icon name="account-balance-wallet" size={24} color={theme.colors.surface} />
            </View>
            <Text style={styles.balanceAmount}>₹{walletBalance.toLocaleString()}</Text>
            <View style={styles.balanceActions}>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => setShowAddMoneyModal(true)}
              >
                <Icon name="add" size={16} color={theme.colors.primary} />
                <Text style={styles.actionButtonText}>Add Money</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.actionButton}
                onPress={() => setShowWithdrawModal(true)}
              >
                <Icon name="remove" size={16} color={theme.colors.primary} />
                <Text style={styles.actionButtonText}>Withdraw</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </Animatable.View>

        {/* Rewards Section */}
        <Animatable.View animation="fadeInUp" delay={200} style={styles.rewardsContainer}>
          <Text style={styles.sectionTitle}>🎁 Rewards & Bonuses</Text>
          
          <View style={styles.rewardCard}>
            <View style={styles.rewardInfo}>
              <Text style={styles.rewardTitle}>Reward Points</Text>
              <Text style={styles.rewardValue}>{rewardPoints} pts</Text>
              <Text style={styles.rewardSubtitle}>Earn points on every transaction</Text>
            </View>
            <View style={styles.rewardIcon}>
              <Icon name="stars" size={32} color={theme.colors.warning} />
            </View>
          </View>

          <TouchableOpacity style={styles.dailyBonusCard} onPress={handleDailyBonus}>
            <View style={styles.bonusInfo}>
              <Text style={styles.bonusTitle}>Daily Login Bonus</Text>
              <Text style={styles.bonusValue}>+{dailyLoginBonus} pts</Text>
              <Text style={styles.bonusSubtitle}>Login daily to earn bonus points</Text>
            </View>
            <View style={styles.bonusIcon}>
              <Icon name="gift" size={28} color={theme.colors.accent} />
            </View>
          </TouchableOpacity>

          <View style={styles.cashbackCard}>
            <View style={styles.cashbackInfo}>
              <Text style={styles.cashbackTitle}>Active User Cashback</Text>
              <Text style={styles.cashbackValue}>5% Cashback</Text>
              <Text style={styles.cashbackSubtitle}>On all coupon purchases</Text>
            </View>
            <View style={styles.cashbackIcon}>
              <Icon name="monetization-on" size={28} color={theme.colors.success} />
            </View>
          </View>
        </Animatable.View>

        {/* Progress Bar */}
        <Animatable.View animation="fadeInUp" delay={300} style={styles.progressContainer}>
          <Text style={styles.progressTitle}>Next Reward Level</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: '65%' }]} />
          </View>
          <Text style={styles.progressText}>650 / 1000 points to next level</Text>
        </Animatable.View>

        {/* Transactions */}
        <Animatable.View animation="fadeInUp" delay={400} style={styles.transactionsContainer}>
          <View style={styles.transactionsHeader}>
            <Text style={styles.sectionTitle}>Recent Transactions</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>
          
          {transactions.map((transaction, index) => renderTransactionItem(transaction, index))}
        </Animatable.View>
      </ScrollView>

      {/* Add Money Modal */}
      <Modal
        visible={showAddMoneyModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddMoneyModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Money</Text>
              <TouchableOpacity onPress={() => setShowAddMoneyModal(false)}>
                <Icon name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.modalContent}>
              <Text style={styles.modalSubtitle}>Enter amount to add to your wallet</Text>
              <TextInput
                style={styles.amountInput}
                placeholder="Enter amount"
                value={addMoneyAmount}
                onChangeText={setAddMoneyAmount}
                keyboardType="numeric"
              />
              
              <View style={styles.quickAmounts}>
                <TouchableOpacity
                  style={styles.quickAmountButton}
                  onPress={() => setAddMoneyAmount('100')}
                >
                  <Text style={styles.quickAmountText}>₹100</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.quickAmountButton}
                  onPress={() => setAddMoneyAmount('500')}
                >
                  <Text style={styles.quickAmountText}>₹500</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.quickAmountButton}
                  onPress={() => setAddMoneyAmount('1000')}
                >
                  <Text style={styles.quickAmountText}>₹1000</Text>
                </TouchableOpacity>
              </View>
            </View>

            <TouchableOpacity style={styles.modalButton} onPress={handleAddMoney}>
              <Text style={styles.modalButtonText}>Add Money</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Withdraw Modal */}
      <Modal
        visible={showWithdrawModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowWithdrawModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modal}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Withdraw Money</Text>
              <TouchableOpacity onPress={() => setShowWithdrawModal(false)}>
                <Icon name="close" size={24} color={theme.colors.text} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.modalContent}>
              <Text style={styles.modalSubtitle}>Enter amount to withdraw</Text>
              <Text style={styles.availableBalance}>Available: ₹{walletBalance}</Text>
              <TextInput
                style={styles.amountInput}
                placeholder="Enter amount"
                value={withdrawAmount}
                onChangeText={setWithdrawAmount}
                keyboardType="numeric"
              />
            </View>

            <TouchableOpacity style={styles.modalButton} onPress={handleWithdraw}>
              <Text style={styles.modalButtonText}>Withdraw</Text>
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
  balanceCard: {
    marginBottom: theme.spacing.lg,
  },
  balanceGradient: {
    borderRadius: 20,
    padding: theme.spacing.lg,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  balanceLabel: {
    fontSize: 16,
    color: theme.colors.surface,
    fontFamily: 'Poppins-Medium',
  },
  balanceAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.colors.surface,
    fontFamily: 'Poppins-Bold',
    marginBottom: theme.spacing.lg,
  },
  balanceActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    flex: 1,
    marginHorizontal: 4,
    justifyContent: 'center',
  },
  actionButtonText: {
    color: theme.colors.primary,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 4,
  },
  rewardsContainer: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
    marginBottom: theme.spacing.md,
  },
  rewardCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  rewardInfo: {
    flex: 1,
  },
  rewardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
  },
  rewardValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.warning,
    fontFamily: 'Poppins-Bold',
    marginVertical: 2,
  },
  rewardSubtitle: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
  },
  rewardIcon: {
    marginLeft: theme.spacing.md,
  },
  dailyBonusCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderWidth: 2,
    borderColor: theme.colors.accent,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bonusInfo: {
    flex: 1,
  },
  bonusTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
  },
  bonusValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.accent,
    fontFamily: 'Poppins-Bold',
    marginVertical: 2,
  },
  bonusSubtitle: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
  },
  bonusIcon: {
    marginLeft: theme.spacing.md,
  },
  cashbackCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cashbackInfo: {
    flex: 1,
  },
  cashbackTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
  },
  cashbackValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: theme.colors.success,
    fontFamily: 'Poppins-Bold',
    marginVertical: 2,
  },
  cashbackSubtitle: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
  },
  cashbackIcon: {
    marginLeft: theme.spacing.md,
  },
  progressContainer: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
    padding: theme.spacing.md,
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
  progressTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
    marginBottom: theme.spacing.sm,
  },
  progressBar: {
    height: 8,
    backgroundColor: theme.colors.background,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: theme.spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: theme.colors.primary,
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
  },
  transactionsContainer: {
    marginBottom: theme.spacing.lg,
  },
  transactionsHeader: {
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
    marginBottom: 2,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 10,
    color: theme.colors.surface,
    fontFamily: 'Poppins-Medium',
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
  modalSubtitle: {
    fontSize: 16,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    marginBottom: theme.spacing.md,
  },
  availableBalance: {
    fontSize: 14,
    color: theme.colors.primary,
    fontFamily: 'Poppins-Medium',
    marginBottom: theme.spacing.sm,
  },
  amountInput: {
    backgroundColor: theme.colors.background,
    borderRadius: 12,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    fontSize: 16,
    fontFamily: 'Poppins-Regular',
    color: theme.colors.text,
    marginBottom: theme.spacing.md,
  },
  quickAmounts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickAmountButton: {
    backgroundColor: theme.colors.background,
    borderRadius: 8,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  quickAmountText: {
    fontSize: 14,
    color: theme.colors.text,
    fontFamily: 'Poppins-Medium',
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

export default WalletScreen;
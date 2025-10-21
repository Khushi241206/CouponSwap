import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import * as Animatable from 'react-native-animatable';
import { theme } from '../styles/theme';

const NotificationsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'swap',
      title: 'Swap Accepted! 🎉',
      message: 'Priya Sharma accepted your swap request for Amazon 30% off coupon',
      time: '2 hours ago',
      isRead: false,
      icon: 'swap-horiz',
      color: theme.colors.success,
    },
    {
      id: 2,
      type: 'deal',
      title: 'New Deal Available! 🔥',
      message: 'Myntra 50% off coupon is now available for just ₹75',
      time: '4 hours ago',
      isRead: false,
      icon: 'local-offer',
      color: theme.colors.primary,
    },
    {
      id: 3,
      type: 'reward',
      title: 'Reward Points Earned! ⭐',
      message: 'You earned 10 reward points for daily login bonus',
      time: '1 day ago',
      isRead: true,
      icon: 'stars',
      color: theme.colors.warning,
    },
    {
      id: 4,
      type: 'sale',
      title: 'Coupon Sold! 💰',
      message: 'Your Flipkart 25% off coupon was sold for ₹100',
      time: '2 days ago',
      isRead: true,
      icon: 'sell',
      color: theme.colors.success,
    },
    {
      id: 5,
      type: 'expiry',
      title: 'Coupon Expiring Soon! ⏰',
      message: 'Your Amazon 30% off coupon expires in 2 days',
      time: '3 days ago',
      isRead: true,
      icon: 'schedule',
      color: theme.colors.error,
    },
    {
      id: 6,
      type: 'purchase',
      title: 'Coupon Purchased! 🛒',
      message: 'You successfully purchased Myntra 40% off coupon',
      time: '4 days ago',
      isRead: true,
      icon: 'shopping-cart',
      color: theme.colors.info,
    },
    {
      id: 7,
      type: 'system',
      title: 'App Update Available! 📱',
      message: 'Update to the latest version for new features and improvements',
      time: '1 week ago',
      isRead: true,
      icon: 'system-update',
      color: theme.colors.placeholder,
    },
  ]);

  const markAsRead = (id) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id
          ? { ...notification, isRead: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const getNotificationIcon = (type) => {
    const iconMap = {
      swap: 'swap-horiz',
      deal: 'local-offer',
      reward: 'stars',
      sale: 'sell',
      expiry: 'schedule',
      purchase: 'shopping-cart',
      system: 'system-update',
    };
    return iconMap[type] || 'notifications';
  };

  const renderNotificationItem = (notification, index) => (
    <Animatable.View
      key={notification.id}
      animation="fadeInUp"
      delay={index * 100}
      style={[
        styles.notificationItem,
        !notification.isRead && styles.unreadNotification,
      ]}
    >
      <TouchableOpacity
        style={styles.notificationContent}
        onPress={() => markAsRead(notification.id)}
      >
        <View style={styles.notificationIcon}>
          <Icon
            name={getNotificationIcon(notification.type)}
            size={24}
            color={notification.color}
          />
        </View>
        
        <View style={styles.notificationDetails}>
          <View style={styles.notificationHeader}>
            <Text style={[
              styles.notificationTitle,
              !notification.isRead && styles.unreadTitle
            ]}>
              {notification.title}
            </Text>
            <Text style={styles.notificationTime}>{notification.time}</Text>
          </View>
          
          <Text style={styles.notificationMessage}>
            {notification.message}
          </Text>
        </View>

        <View style={styles.notificationActions}>
          {!notification.isRead && (
            <View style={styles.unreadDot} />
          )}
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => deleteNotification(notification.id)}
          >
            <Icon name="close" size={16} color={theme.colors.placeholder} />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </Animatable.View>
  );

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>
        <Text style={styles.headerSubtitle}>Stay updated with your activities</Text>
      </LinearGradient>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Actions */}
        <Animatable.View animation="fadeInUp" style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={markAllAsRead}
          >
            <Icon name="done-all" size={20} color={theme.colors.primary} />
            <Text style={styles.quickActionText}>Mark All Read</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => setNotifications([])}
          >
            <Icon name="clear-all" size={20} color={theme.colors.error} />
            <Text style={styles.quickActionText}>Clear All</Text>
          </TouchableOpacity>
        </Animatable.View>

        {/* Notifications List */}
        <View style={styles.notificationsList}>
          {notifications.length > 0 ? (
            notifications.map((notification, index) =>
              renderNotificationItem(notification, index)
            )
          ) : (
            <Animatable.View
              animation="fadeInUp"
              style={styles.emptyState}
            >
              <Icon name="notifications-none" size={64} color={theme.colors.placeholder} />
              <Text style={styles.emptyTitle}>No Notifications</Text>
              <Text style={styles.emptySubtitle}>
                You're all caught up! New notifications will appear here.
              </Text>
            </Animatable.View>
          )}
        </View>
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
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: theme.colors.surface,
    fontFamily: 'Poppins-Bold',
  },
  unreadBadge: {
    backgroundColor: theme.colors.accent,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginLeft: theme.spacing.sm,
  },
  unreadBadgeText: {
    color: theme.colors.surface,
    fontSize: 12,
    fontWeight: 'bold',
    fontFamily: 'Poppins-Bold',
  },
  headerSubtitle: {
    fontSize: 16,
    color: theme.colors.lightPink,
    fontFamily: 'Poppins-Regular',
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
    paddingTop: theme.spacing.md,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.lg,
  },
  quickActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: 12,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    flex: 1,
    marginHorizontal: 4,
    justifyContent: 'center',
    shadowColor: theme.colors.shadow,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  quickActionText: {
    color: theme.colors.text,
    fontSize: 14,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
    marginLeft: 4,
  },
  notificationsList: {
    paddingBottom: theme.spacing.lg,
  },
  notificationItem: {
    backgroundColor: theme.colors.surface,
    borderRadius: 16,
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
  unreadNotification: {
    borderLeftWidth: 4,
    borderLeftColor: theme.colors.primary,
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: theme.spacing.md,
  },
  notificationIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  notificationDetails: {
    flex: 1,
  },
  notificationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.xs,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
    flex: 1,
    marginRight: theme.spacing.sm,
  },
  unreadTitle: {
    color: theme.colors.primary,
  },
  notificationTime: {
    fontSize: 12,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
  },
  notificationMessage: {
    fontSize: 14,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    lineHeight: 20,
  },
  notificationActions: {
    alignItems: 'center',
    marginLeft: theme.spacing.sm,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    marginBottom: theme.spacing.sm,
  },
  deleteButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: theme.colors.text,
    fontFamily: 'Poppins-Bold',
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  emptySubtitle: {
    fontSize: 16,
    color: theme.colors.placeholder,
    fontFamily: 'Poppins-Regular',
    textAlign: 'center',
    lineHeight: 22,
    paddingHorizontal: theme.spacing.lg,
  },
});

export default NotificationsScreen;
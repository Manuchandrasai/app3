import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { Clock, CircleCheck as CheckCircle, Truck, Package } from 'lucide-react-native';
import { OrderCard } from '../../components/OrderCard';

export default function OrdersScreen() {
  const orders = [
    {
      id: 'ORD001',
      shopName: 'CleanMax Laundry',
      status: 'Washing',
      items: ['2 Shirts', '1 Jeans', '3 Towels'],
      amount: 280,
      pickupDate: '15 Jan, 10:00 AM',
      deliveryDate: '16 Jan, 6:00 PM',
      statusSteps: [
        { step: 'Order Placed', completed: true, time: '15 Jan, 9:00 AM' },
        { step: 'Picked Up', completed: true, time: '15 Jan, 10:30 AM' },
        { step: 'Washing', completed: true, time: '15 Jan, 2:00 PM', current: true },
        { step: 'Ready for Delivery', completed: false, time: '' },
        { step: 'Delivered', completed: false, time: '' }
      ]
    },
    {
      id: 'ORD002',
      shopName: 'Fresh & Clean',
      status: 'Delivered',
      items: ['1 Jacket', '2 Pants'],
      amount: 420,
      pickupDate: '13 Jan, 11:00 AM',
      deliveryDate: '14 Jan, 7:00 PM',
      statusSteps: [
        { step: 'Order Placed', completed: true, time: '13 Jan, 10:00 AM' },
        { step: 'Picked Up', completed: true, time: '13 Jan, 11:30 AM' },
        { step: 'Dry Cleaning', completed: true, time: '13 Jan, 3:00 PM' },
        { step: 'Ready for Delivery', completed: true, time: '14 Jan, 5:00 PM' },
        { step: 'Delivered', completed: true, time: '14 Jan, 7:00 PM', current: true }
      ]
    }
  ];

  const activeOrders = orders.filter(order => order.status !== 'Delivered');
  const completedOrders = orders.filter(order => order.status === 'Delivered');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>My Orders</Text>
        </View>

        {/* Active Orders */}
        {activeOrders.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Active Orders</Text>
            {activeOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </View>
        )}

        {/* Completed Orders */}
        {completedOrders.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Order History</Text>
            {completedOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </View>
        )}

        {orders.length === 0 && (
          <View style={styles.emptyState}>
            <Package size={64} color="#9CA3AF" />
            <Text style={styles.emptyTitle}>No Orders Yet</Text>
            <Text style={styles.emptySubtitle}>Your order history will appear here</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  section: {
    paddingVertical: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 8,
  },
});
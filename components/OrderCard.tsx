import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { CircleCheck as CheckCircle, Clock, ChevronDown, ChevronUp } from 'lucide-react-native';

interface OrderStep {
  step: string;
  completed: boolean;
  time: string;
  current?: boolean;
}

interface Order {
  id: string;
  shopName: string;
  status: string;
  items: string[];
  amount: number;
  pickupDate: string;
  deliveryDate: string;
  statusSteps: OrderStep[];
}

interface OrderCardProps {
  order: Order;
}

export function OrderCard({ order }: OrderCardProps) {
  const [expanded, setExpanded] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered': return '#10B981';
      case 'Washing': return '#4A90E2';
      case 'Ready for Delivery': return '#F59E0B';
      default: return '#6B7280';
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.orderInfo}>
          <Text style={styles.orderId}>#{order.id}</Text>
          <Text style={styles.shopName}>{order.shopName}</Text>
          <Text style={styles.items}>{order.items.join(', ')}</Text>
        </View>
        <View style={styles.statusContainer}>
          <View style={[styles.statusBadge, { backgroundColor: getStatusColor(order.status) + '20' }]}>
            <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
              {order.status}
            </Text>
          </View>
          <Text style={styles.amount}>₹{order.amount}</Text>
        </View>
      </View>

      <View style={styles.datesContainer}>
        <Text style={styles.dateText}>Pickup: {order.pickupDate}</Text>
        <Text style={styles.dateText}>Delivery: {order.deliveryDate}</Text>
      </View>

      <TouchableOpacity 
        style={styles.expandButton}
        onPress={() => setExpanded(!expanded)}
      >
        <Text style={styles.expandButtonText}>
          {expanded ? 'Hide' : 'Show'} Order Timeline
        </Text>
        {expanded ? (
          <ChevronUp size={20} color="#4A90E2" />
        ) : (
          <ChevronDown size={20} color="#4A90E2" />
        )}
      </TouchableOpacity>

      {expanded && (
        <View style={styles.timeline}>
          {order.statusSteps.map((step, index) => (
            <View key={index} style={styles.timelineStep}>
              <View style={styles.timelineIcon}>
                {step.completed ? (
                  <CheckCircle 
                    size={20} 
                    color={step.current ? '#4A90E2' : '#10B981'} 
                    fill={step.current ? '#4A90E2' : '#10B981'}
                  />
                ) : (
                  <Clock size={20} color="#9CA3AF" />
                )}
              </View>
              <View style={styles.timelineContent}>
                <Text style={[
                  styles.stepTitle,
                  { color: step.completed ? '#1F2937' : '#9CA3AF' }
                ]}>
                  {step.step}
                </Text>
                {step.time && (
                  <Text style={styles.stepTime}>{step.time}</Text>
                )}
              </View>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  orderInfo: {
    flex: 1,
  },
  orderId: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  shopName: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  items: {
    fontSize: 14,
    color: '#374151',
  },
  statusContainer: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  amount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  datesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  dateText: {
    fontSize: 12,
    color: '#6B7280',
  },
  expandButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  expandButtonText: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '500',
    marginRight: 4,
  },
  timeline: {
    paddingTop: 16,
  },
  timelineStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  timelineIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  timelineContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 2,
  },
  stepTime: {
    fontSize: 12,
    color: '#6B7280',
  },
});
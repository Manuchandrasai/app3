import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { MapPin, Phone, Star } from 'lucide-react-native';
import { router } from 'expo-router';
import { LaundryShopCard } from '../../components/LaundryShopCard';
import { ServiceCategory } from '../../components/ServiceCategory';

export default function HomeScreen() {
  const laundryShops = [
    {
      id: '1',
      name: 'CleanMax Laundry',
      distance: '0.5 km',
      rating: 4.8,
      reviews: 120,
      services: ['Wash & Fold', 'Dry Clean'],
      phone: '+91-9876543210'
    },
    {
      id: '2',
      name: 'Fresh & Clean',
      distance: '1.2 km',
      rating: 4.6,
      reviews: 85,
      services: ['Premium Wash', 'Ironing'],
      phone: '+91-9876543211'
    },
    {
      id: '3',
      name: 'Quick Wash Hub',
      distance: '2.0 km',
      rating: 4.5,
      reviews: 95,
      services: ['Express Wash', 'Dry Clean'],
      phone: '+91-9876543212'
    }
  ];

  const categories = [
    { name: 'Wash & Fold', icon: '👕', color: '#4A90E2' },
    { name: 'Dry Clean', icon: '🧥', color: '#10B981' },
    { name: 'Ironing', icon: '👔', color: '#F59E0B' },
    { name: 'Premium Wash', icon: '✨', color: '#8B5CF6' }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.locationContainer}>
            <MapPin size={20} color="#4A90E2" />
            <Text style={styles.locationText}>Koramangala, Bangalore</Text>
          </View>
          <Text style={styles.greeting}>Hi, Rajesh! 👋</Text>
          <Text style={styles.subtitle}>What would you like to wash today?</Text>
        </View>

        {/* Service Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Quick Services</Text>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesScroll}
            contentContainerStyle={styles.categoriesContent}
          >
            {categories.map((category, index) => (
              <ServiceCategory 
                key={index}
                name={category.name}
                icon={category.icon}
                color={category.color}
                onPress={() => router.push('/booking')}
              />
            ))}
          </ScrollView>
        </View>

        {/* Nearby Shops */}
        <View style={styles.shopsSection}>
          <Text style={styles.sectionTitle}>Nearby Laundry Shops</Text>
          {laundryShops.map((shop) => (
            <LaundryShopCard 
              key={shop.id}
              shop={shop}
              onCallPress={() => console.log('Call:', shop.phone)}
              onBookPress={() => router.push('/booking')}
            />
          ))}
        </View>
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
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  categoriesSection: {
    paddingVertical: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  categoriesScroll: {
    paddingLeft: 20,
  },
  categoriesContent: {
    paddingRight: 20,
  },
  shopsSection: {
    paddingBottom: 24,
  },
});
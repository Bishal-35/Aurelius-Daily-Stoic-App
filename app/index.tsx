import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ImageBackground, TouchableOpacity, StatusBar, ActivityIndicator, Alert, Platform, SafeAreaView } from 'react-native';
// 1. IMPORT NEW ICON LIBRARIES
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Notifications from 'expo-notifications';
import DateTimePicker from '@react-native-community/datetimepicker';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

// --- STOIC IMAGES LIST ---
const STOIC_IMAGES = [
  'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?q=80&w=1080', // Foggy Forest
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1080', // Mountain Lake
  'https://images.unsplash.com/photo-1518182170546-0766ce6fec56?q=80&w=1080', // Dark Snow
  'https://images.unsplash.com/photo-1533575770077-052fa2c609fc?q=80&w=1080', // Dark Leaves
  'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=1080', // Stormy Sea
  'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1080', // Starry Sky
];

export default function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [backgroundUri, setBackgroundUri] = useState(STOIC_IMAGES[1]);
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [scheduledTime, setScheduledTime] = useState(null);

  const fetchQuote = async () => { /* ... same logic ... */ }; // Kept purely for brevity in this snippet, logic is below inside refreshContent
  
  const refreshContent = async () => {
      setLoading(true);
      try {
        const response = await fetch('https://dummyjson.com/quotes/random');
        const data = await response.json();
        setQuote({ text: data.quote, author: data.author });
        
        const randomImage = STOIC_IMAGES[Math.floor(Math.random() * STOIC_IMAGES.length)];
        setBackgroundUri(randomImage);
      } catch (err) {
          setQuote({ text: "The obstacle is the way.", author: "Marcus Aurelius" });
      } finally {
          setLoading(false);
      }
  }

  useEffect(() => {
    refreshContent();
    setupNotifications();
  }, []);

  const setupNotifications = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') return;
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync('default', {
        name: 'Daily Wisdom', importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250], lightColor: '#FF231F7C',
      });
    }
  };

  const onTimeChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShowPicker(Platform.OS === 'ios');
    setDate(currentDate);
    if (Platform.OS === 'android' && event.type === 'set') scheduleDailyQuote(currentDate);
  };

  const scheduleDailyQuote = async (triggerDate) => {
    const timeToSchedule = triggerDate || date;
    await Notifications.cancelAllScheduledNotificationsAsync();
    const triggerHour = timeToSchedule.getHours();
    const triggerMinute = timeToSchedule.getMinutes();

    try {
      await Notifications.scheduleNotificationAsync({
        content: { title: "Daily Stoic Wisdom 🏛️", body: "Your daily quote is waiting.", sound: true },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: triggerHour, minute: triggerMinute, repeats: true, channelId: 'default' },
      });
      const timeString = timeToSchedule.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setScheduledTime(timeString);
      Alert.alert("Routine Set", `You will be notified daily at ${timeString}.`);
    } catch (error) { Alert.alert("Error", "Could not schedule."); }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <ImageBackground 
        source={{ uri: backgroundUri }} 
        style={styles.background}
        imageStyle={{ opacity: 0.5, backgroundColor: '#000' }} 
      >
        <SafeAreaView style={styles.safeArea}>
          
          {/* --- TOP: ACTIVE SCHEDULE INDICATOR --- */}
          <View style={styles.topBar}>
            {scheduledTime && (
                <View style={styles.badge}>
                    {/* NEW ICON: Checkmark Bell */}
                    <MaterialCommunityIcons name="bell-check-outline" size={16} color="#AAB396" />
                    <Text style={styles.badgeText}>Active: {scheduledTime}</Text>
                </View>
            )}
          </View>

          {/* --- MIDDLE: MAIN CONTENT --- */}
          <View style={styles.contentContainer}>
            {/* NEW ICON: Greek Pillar instead of Chat Bubble */}
            <MaterialCommunityIcons name="pillar" size={70} color="#fff" style={{marginBottom: 30, opacity: 0.9, textShadowColor: 'black', textShadowRadius: 10}} />
            
            {loading ? (
              <ActivityIndicator size="large" color="#fff" />
            ) : (
              <View style={{ alignItems: 'center' }}>
                <Text style={styles.quoteText}>"{quote?.text}"</Text>
                <Text style={styles.authorText}>— {quote?.author}</Text>
              </View>
            )}
          </View>

          {/* --- BOTTOM: CONTROLS --- */}
          <View style={styles.bottomBar}>
            
            <TouchableOpacity style={styles.iconButton} onPress={refreshContent}>
               <View style={styles.circleBtn}>
                 {/* NEW ICON: Sync Circle */}
                 <Ionicons name="sync" size={24} color="#FFF" />
               </View>
               <Text style={styles.iconLabel}>New Wisdom</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.iconButton} onPress={() => setShowPicker(true)}>
               <View style={styles.circleBtn}>
                 {/* NEW ICON: Bell Notification */}
                 <Ionicons name="notifications-outline" size={24} color="#FFF" />
               </View>
               <Text style={styles.iconLabel}>Set Reminder</Text>
            </TouchableOpacity>

            {showPicker && (
                <View style={styles.pickerWrapper}>
                    <DateTimePicker value={date} mode="time" display="default" onChange={onTimeChange} themeVariant="dark" />
                    {Platform.OS === 'ios' && (
                         <TouchableOpacity style={styles.confirmBtn} onPress={() => { setShowPicker(false); scheduleDailyQuote(); }}>
                             <Text style={styles.confirmText}>Confirm Time</Text>
                         </TouchableOpacity>
                    )}
                </View>
            )}

          </View>

        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  background: { flex: 1, justifyContent: 'center' },
  safeArea: { flex: 1, justifyContent: 'space-between', width: '100%' },
  
  topBar: { alignItems: 'center', paddingTop: 20, height: 60 },
  badge: { 
      flexDirection: 'row', alignItems: 'center', 
      backgroundColor: 'rgba(0,0,0,0.7)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 25,
      borderWidth: 1, borderColor: '#AAB396'
  },
  badgeText: { color: '#AAB396', fontSize: 13, fontWeight: '600', marginLeft: 8 },

  contentContainer: { padding: 30, alignItems: 'center', justifyContent: 'center' },
  quoteText: { 
    color: '#fff', fontSize: 26, fontWeight: '400', textAlign: 'center', 
    fontStyle: 'italic', marginBottom: 25, lineHeight: 38,
    textShadowColor: 'rgba(0, 0, 0, 0.9)', textShadowOffset: {width: 0, height: 2}, textShadowRadius: 15
  },
  authorText: { 
    color: '#AAB396', fontSize: 15, fontWeight: 'bold', textTransform: 'uppercase', 
    letterSpacing: 3, textAlign: 'center'
  },

  bottomBar: { 
      flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center',
      paddingBottom: 50, paddingTop: 20,
  },
  iconButton: { alignItems: 'center' },
  // NEW STYLE: Circle background for buttons
  circleBtn: {
    width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center', alignItems: 'center', marginBottom: 8,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)'
  },
  iconLabel: { color: '#CCC', fontSize: 11, fontWeight: '600', letterSpacing: 0.5 },

  pickerWrapper: {
      position: 'absolute', bottom: 120, alignSelf: 'center', 
      backgroundColor: '#1A1A1A', borderRadius: 20, padding: 20,
      shadowColor: "#000", shadowOffset: {width: 0, height: 10}, shadowOpacity: 0.6, shadowRadius: 20,
      borderWidth: 1, borderColor: '#333'
  },
  confirmBtn: { marginTop: 15, backgroundColor: '#AAB396', paddingVertical: 12, borderRadius: 12, alignItems: 'center' },
  confirmText: { fontWeight: 'bold', color: '#000', fontSize: 16 }
});
import 'package:dio/dio.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/network/api_client.dart';

class EventModel {
  final String id;
  final String title;
  final String description;
  final String date;
  final String time;
  final String venue;
  final String? imageUrl;
  final bool isPublished;

  EventModel({
    required this.id,
    required this.title,
    required this.description,
    required this.date,
    required this.time,
    required this.venue,
    this.imageUrl,
    required this.isPublished,
  });

  factory EventModel.fromJson(Map<String, dynamic> json) {
    return EventModel(
      id: json['id'],
      title: json['title'],
      description: json['description'] ?? '',
      date: json['date'],
      time: json['time'],
      venue: json['venue'],
      imageUrl: json['imageUrl'] ?? 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
      isPublished: json['isPublished'] ?? false,
    );
  }
}

final eventRepositoryProvider = Provider<EventRepository>((ref) {
  final apiClient = ref.watch(apiClientProvider);
  return EventRepository(apiClient.dio);
});

class EventRepository {
  final Dio _dio;

  EventRepository(this._dio);

  Future<List<EventModel>> getEvents() async {
    try {
      final response = await _dio.get('/events');
      final data = response.data as List;
      return data.map((e) => EventModel.fromJson(e)).toList();
    } catch (e) {
      throw Exception('Failed to fetch events: ${e.toString()}');
    }
  }

  Future<bool> registerForEvent(String eventId) async {
    try {
      final response = await _dio.post('/registrations/$eventId');
      return response.statusCode == 201;
    } catch (e) {
      throw Exception('Failed to register for event');
    }
  }

  Future<Map<String, dynamic>> createOrder(String eventId, double amount) async {
    try {
      final response = await _dio.post('/payments/create-order', data: {
        'eventId': eventId,
        'amount': amount,
      });
      return response.data;
    } catch (e) {
      throw Exception('Failed to create payment order');
    }
  }

  Future<bool> verifyPayment(String orderId, String paymentId, String signature) async {
    try {
      final response = await _dio.post('/payments/verify', data: {
        'razorpayOrderId': orderId,
        'razorpayPaymentId': paymentId,
        'signature': signature,
      });
      return response.statusCode == 201 || response.statusCode == 200;
    } catch (e) {
      throw Exception('Failed to verify payment');
    }
  }
}

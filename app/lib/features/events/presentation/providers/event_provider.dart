import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../data/event_repository.dart';

final eventsProvider = FutureProvider<List<EventModel>>((ref) async {
  final repository = ref.watch(eventRepositoryProvider);
  return repository.getEvents();
});

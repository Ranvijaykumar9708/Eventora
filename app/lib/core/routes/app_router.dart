import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../features/events/presentation/screens/home_screen.dart';
import '../../features/auth/presentation/screens/login_screen.dart';
import '../../features/auth/presentation/screens/register_screen.dart';
import '../../features/tickets/presentation/screens/ticket_screen.dart';

import '../../features/events/presentation/screens/event_details_screen.dart';
import '../../features/events/data/event_repository.dart';

final goRouterProvider = Provider<GoRouter>((ref) {
  return GoRouter(
    initialLocation: '/login',
    routes: [
      GoRoute(
        path: '/login',
        builder: (context, state) => const LoginScreen(),
      ),
      GoRoute(
        path: '/register',
        builder: (context, state) => const RegisterScreen(),
      ),
      GoRoute(
        path: '/',
        builder: (context, state) => const HomeScreen(),
      ),
      GoRoute(
        path: '/event-details',
        builder: (context, state) {
          final event = state.extra as EventModel;
          return EventDetailsScreen(event: event);
        },
      ),
      GoRoute(
        path: '/ticket',
        builder: (context, state) => const TicketScreen(),
      ),
    ],
  );
});

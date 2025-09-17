export type Routes = {
  SplashScreen: undefined;
  OnboardingScreen: undefined;
  SignUpWithMobile: undefined;
  Home:
    | {
        selectedAddress?: string;
        selectedCoords?: { latitude: number; longitude: number };
      }
    | undefined;
  
  BottomTab: undefined;
  MapPicker: undefined;
  SingleProduct: { id: number | string };
  AppointmentBooking: undefined;
};

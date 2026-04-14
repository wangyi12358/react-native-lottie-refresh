import 'react-native';

declare module 'react-native' {
  interface ViewProps {
    /** Provided by NativeWind / Uniwind when used in the host app. */
    className?: string;
  }
}

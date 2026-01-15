import { useState } from 'react';
import { AlertCircle, Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function MicrophonePermissionAlert() {
  const [dismissed, setDismissed] = useState(false);

  const requestPermission = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setDismissed(true);
    } catch (error) {
      const err = error as DOMException;
      if (err.name === 'NotAllowedError') {
        alert('Permission Denied: Please allow microphone access in your browser settings.\n\nChrome/Edge: Click the lock icon → Permissions → Allow Microphone\nFirefox: Check the permission prompt at the top of the page');
      }
    }
  };

  if (dismissed) return null;

  return (
    <Alert className="border-yellow-200 bg-yellow-50 mb-4">
      <AlertCircle className="h-4 w-4 text-yellow-600" />
      <AlertTitle className="text-yellow-800">Microphone Permission Required</AlertTitle>
      <AlertDescription className="text-yellow-700">
        This app needs microphone access for voice therapy exercises.
        <div className="mt-3 flex gap-2">
          <Button 
            size="sm" 
            onClick={requestPermission}
            className="bg-yellow-600 hover:bg-yellow-700"
          >
            <Mic className="w-4 h-4 mr-2" />
            Grant Permission
          </Button>
          <Button 
            size="sm" 
            variant="outline"
            onClick={() => setDismissed(true)}
          >
            Dismiss
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  );
}

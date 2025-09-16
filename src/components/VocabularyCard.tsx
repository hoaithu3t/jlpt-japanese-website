import { useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Volume2, RotateCcw } from "lucide-react";

interface VocabularyCardProps {
  word: string;
  reading: string;
  meaning: string;
  level: string;
  partOfSpeech: string;
}

export function VocabularyCard({ word, reading, meaning, level, partOfSpeech }: VocabularyCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <Card className="w-full max-w-sm h-64 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
      <CardContent className="p-6 h-full flex flex-col justify-between">
        {!isFlipped ? (
          // Front of card
          <div className="text-center">
            <div className="flex justify-between items-start mb-4">
              <Badge variant="secondary">{level}</Badge>
              <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                <Volume2 className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-4 mt-8">
              <div className="text-4xl font-medium">{word}</div>
              <div className="text-xl text-muted-foreground">{reading}</div>
            </div>
            
            <Badge variant="outline" className="mt-8">{partOfSpeech}</Badge>
          </div>
        ) : (
          // Back of card
          <div className="text-center">
            <div className="flex justify-end mb-4">
              <Button variant="ghost" size="sm" onClick={(e) => e.stopPropagation()}>
                <RotateCcw className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="space-y-6 mt-8">
              <div className="text-sm text-muted-foreground">{word} ({reading})</div>
              <div className="text-2xl font-medium">{meaning}</div>
              <Badge variant="outline">{partOfSpeech}</Badge>
            </div>
          </div>
        )}
        
        <div className="text-center mt-4">
          <p className="text-xs text-muted-foreground">
            Click to {isFlipped ? 'show word' : 'reveal meaning'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
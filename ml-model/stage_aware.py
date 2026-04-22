from disease_info import DISEASE_DATABASE

class StageAwarePredictor:
    def __init__(self):
        self.severity_modifiers = {
            'seedling': {'High': 1.5, 'Medium': 1.2, 'Low': 1.0},
            'growing': {'High': 1.0, 'Medium': 1.0, 'Low': 1.0},
            'harvesting': {'High': 1.3, 'Medium': 1.1, 'Low': 0.8}
        }
        
        self.stage_suggestions = {
            'seedling': [
                "Focus on protecting young plants from fungal diseases",
                "Ensure proper spacing for air circulation",
                "Avoid overwatering to prevent damping off"
            ],
            'growing': [
                "Regular monitoring for early disease signs",
                "Apply preventive treatments during humid weather",
                "Maintain balanced nutrition for plant health"
            ],
            'harvesting': [
                "Harvest crops promptly to prevent disease spread",
                "Store harvested produce in cool, dry conditions",
                "Clean equipment between fields"
            ]
        }
    
    def enhance_prediction(self, prediction, growth_stage, disease_info):
        """Add stage-specific information to prediction"""
        severity = disease_info['severity']
        multiplier = self.severity_modifiers.get(growth_stage, {}).get(severity, 1.0)
        
        adjusted_severity = self._adjust_severity(severity, multiplier)
        stage_suggestions = self.stage_suggestions.get(growth_stage, [])
        
        return {
            **prediction,
            'severity': adjusted_severity,
            'suggestions': stage_suggestions + disease_info['suggestions']
        }
    
    def _adjust_severity(self, severity, multiplier):
        """Adjust severity based on growth stage"""
        levels = ['Low', 'Medium', 'High']
        if multiplier > 1.2:
            idx = min(levels.index(severity) + 1, 2)
            return levels[idx]
        elif multiplier < 0.9:
            idx = max(levels.index(severity) - 1, 0)
            return levels[idx]
        return severity

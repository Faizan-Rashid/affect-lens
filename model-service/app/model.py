import torch
import torch.nn as nn

### Define Hybrid Model(Make class)
class efficientnet_b1_gcvit_xxtiny_hybrid(nn.Module):
    def __init__(self,
                efficientnet_b1,
                gcvit_xxtiny,
                num_classes=7):
      super().__init__()

      # efficientnet_b1 part
      self.efficientnet_features = efficientnet_b1.features
      self.efficientnet_pool = efficientnet_b1.avgpool
      self.efficientnet_b1_features = efficientnet_b1.classifier[1].in_features

      # gcvit_xxtiny part
      self.gcvit_xxtiny = gcvit_xxtiny
      self.gcvit_xxtiny_features = gcvit_xxtiny.head.in_features

      # classifier
      self.classifier = nn.Sequential(
          nn.Dropout(p=0.2, inplace=True),
          nn.Linear(in_features=self.efficientnet_b1_features + self.gcvit_xxtiny_features,
                    out_features=num_classes,
                    bias=True)
      )

    def forward(self, x):
      x1 = self.efficientnet_features(x)
      x1 = self.efficientnet_pool(x1)
      x1 = torch.flatten(x1, 1)

      x2 = self.gcvit_xxtiny.forward_features(x)
      x2 = self.gcvit_xxtiny.forward_head(x2, pre_logits=True)
      x2 = torch.flatten(x2, 1)

      x = torch.cat((x1, x2), dim=1)

      return self.classifier(x)



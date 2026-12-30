import * as React from 'react';
import {
  PageSection,
  Title,
  Button,
  Card,
  CardTitle,
  CardBody,
  Label,
  Toolbar,
  ToolbarContent,
  ToolbarItem,
} from '@patternfly/react-core';
import { Table, Thead, Tr, Th, Tbody, Td } from '@patternfly/react-table';
import { SyncIcon } from '@patternfly/react-icons';
import {
  RECIPES,
  STORES,
  cheapestStoreFor,
  generateWeekPlan,
  DAYS,
  Recipe,
} from './data';

interface PlanRow {
  day: string;
  recipe: Recipe;
  cheapest: string;
  total: number;
}

const MealPlanner: React.FunctionComponent = () => {
  const [plan, setPlan] = React.useState<PlanRow[]>(() => generateWeekPlan());

  const handleGenerate = () => {
    setPlan(generateWeekPlan());
  };

  return (
    <PageSection hasBodyWrapper={false}>
      <Title headingLevel="h1" size="lg">
        Planificateur de repas — semaine en cours
      </Title>
      <Toolbar>
        <ToolbarContent>
          <ToolbarItem>
            <Button variant="primary" icon={<SyncIcon />} onClick={handleGenerate}>
              Générer la semaine
            </Button>
          </ToolbarItem>
        </ToolbarContent>
      </Toolbar>

      <Card style={{ marginTop: '1rem' }}>
        <CardTitle>Repas de la semaine et lieu le moins cher (Sherbrooke)</CardTitle>
        <CardBody>
          <Table aria-label="Repas de la semaine">
            <Thead>
              <Tr>
                <Th>Jour</Th>
                <Th>Repas</Th>
                <Th>Ingrédients</Th>
                <Th>Lieu le moins cher</Th>
                <Th>Coût estimé ($)</Th>
              </Tr>
            </Thead>
            <Tbody>
              {plan.map((row) => (
                <Tr key={row.day}>
                  <Td dataLabel="Jour">{row.day}</Td>
                  <Td dataLabel="Repas">{row.recipe.name}</Td>
                  <Td dataLabel="Ingrédients">{row.recipe.ingredients.join(', ')}</Td>
                  <Td dataLabel="Lieu le moins cher">
                    <Label color="blue">{row.cheapest}</Label>
                  </Td>
                  <Td dataLabel="Coût estimé">{row.total.toFixed(2)}</Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </CardBody>
      </Card>

      <Card style={{ marginTop: '1rem' }}>
        <CardTitle>Épiceries sherbrookoises comparées</CardTitle>
        <CardBody>
          <p style={{ marginBottom: '0.5rem' }}>
            Épiceries prises en compte : {STORES.join(', ')}.
          </p>
          <p style={{ marginBottom: '0.5rem' }}>
            Recettes disponibles : {RECIPES.length}.
          </p>
          <p>
            Pour chaque recette, le coût total des ingrédients est calculé pour chaque épicerie
            et l'épicerie la moins chère est affichée.
          </p>
        </CardBody>
      </Card>
    </PageSection>
  );
};

export { MealPlanner };